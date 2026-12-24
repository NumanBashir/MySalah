import { Coordinates, Qibla } from 'adhan';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { smoothHeading } from '../utils/compass';
import type { SavedLocation } from '../types';

type OrientationPermission = 'prompt' | 'granted' | 'denied' | 'unsupported';

type WebHeadingSource = 'browser' | 'true' | null;

type WebHeadingState = {
  accuracy: number | null;
  error: string | null;
  heading: number | null;
  permissionStatus: OrientationPermission;
  source: WebHeadingSource;
};

type WebDeviceOrientationEvent = DeviceOrientationEvent & {
  webkitCompassAccuracy?: number;
  webkitCompassHeading?: number;
};

type DeviceOrientationEventWithPermission = typeof DeviceOrientationEvent & {
  requestPermission?: (absolute?: boolean) => Promise<OrientationPermission>;
};

const initialHeadingState: WebHeadingState = {
  accuracy: null,
  error: null,
  heading: null,
  permissionStatus: 'prompt',
  source: null,
};

function normalizeDegrees(value: number) {
  return ((value % 360) + 360) % 360;
}

function getOrientationAngle() {
  if (typeof window.screen?.orientation?.angle === 'number') {
    return window.screen.orientation.angle;
  }

  const legacyWindow = window as Window & { orientation?: number };

  return typeof legacyWindow.orientation === 'number'
    ? legacyWindow.orientation
    : 0;
}

function getDeviceOrientationEvent() {
  if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
    return null;
  }

  return window.DeviceOrientationEvent as DeviceOrientationEventWithPermission;
}

function getAccuracyLevel(event: WebDeviceOrientationEvent) {
  if (typeof event.webkitCompassAccuracy === 'number') {
    if (event.webkitCompassAccuracy <= 20) {
      return 3;
    }

    if (event.webkitCompassAccuracy <= 35) {
      return 2;
    }

    return 1;
  }

  return event.absolute ? 2 : 1;
}

function getHeadingValue(event: WebDeviceOrientationEvent) {
  if (typeof event.webkitCompassHeading === 'number' && Number.isFinite(event.webkitCompassHeading) && event.webkitCompassHeading >= 0 && (event.webkitCompassAccuracy ?? 0) >= 0) {
    return {
      source: 'true' as const,
      value: event.webkitCompassHeading + getOrientationAngle(),
    };
  }

  if (event.absolute && typeof event.alpha === 'number' && Number.isFinite(event.alpha)) {
    return {
      source: 'browser' as const,
      value: 360 - event.alpha + getOrientationAngle(),
    };
  }

  return null;
}

function getHeadingStatusText({
  accuracy,
  error,
  heading,
  permissionStatus,
  source,
}: WebHeadingState) {
  if (permissionStatus === 'unsupported') {
    return 'This browser does not expose compass heading. Try Safari or Chrome on a phone over HTTPS.';
  }

  if (permissionStatus === 'denied') {
    return 'Compass permission was denied. Enable motion and orientation access in Safari settings.';
  }

  if (permissionStatus === 'prompt') {
    return 'Tap Enable compass to start live Qibla direction on this device.';
  }

  if (error) {
    return 'Compass heading is unavailable right now.';
  }

  if (heading === null) {
    return 'Waiting for browser compass heading.';
  }

  if (accuracy === null || accuracy <= 1) {
    return 'Browser compass accuracy is low. Keep the phone flat and move away from magnets or metal.';
  }

  if (source === 'browser') {
    return 'Using browser orientation data. Keep the phone flat and compare once with a known Qibla direction.';
  }

  return 'Hold your phone flat. Turn until the Kaaba icon is at the top, in line with the arrow.';
}

export function useQibla(location: SavedLocation) {
  const [headingState, setHeadingState] =
    useState<WebHeadingState>(initialHeadingState);
  const removeListenersRef = useRef<(() => void) | null>(null);

  const qiblaAngle = useMemo(
    () =>
      normalizeDegrees(
        Qibla(new Coordinates(location.latitude, location.longitude)),
      ),
    [location.latitude, location.longitude],
  );

  const startListening = useCallback(() => {
    if (typeof window === 'undefined') {
      setHeadingState((current) => ({
        ...current,
        permissionStatus: 'unsupported',
      }));
      return;
    }

    removeListenersRef.current?.();

    let displayed: number | null = null;
    let target = 0;
    let accuracy = 0;
    let source: WebHeadingSource = null;
    let frame: number | null = null;
    let lastTime = 0;
    let timeout: number | undefined;

    function reset() {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      displayed = null;
      window.clearTimeout(timeout);
    }

    function waitForCompass() {
      reset();
      setHeadingState({ ...initialHeadingState, permissionStatus: 'granted' });
      if (!document.hidden) {
        timeout = window.setTimeout(() => {
          setHeadingState(current => ({ ...current, error: 'No absolute heading' }));
        }, 4000);
      }
    }

    function animate(time: number) {
      displayed = displayed === null ? target
        : smoothHeading(displayed, target, Math.max(0, time - lastTime));
      lastTime = time;
      setHeadingState({
        accuracy, source, heading: displayed, permissionStatus: 'granted', error: null,
      });
      frame = displayed === target ? null : window.requestAnimationFrame(animate);
    }

    const handleOrientation = (event: Event) => {
      if (document.hidden) return;
      const reading = getHeadingValue(event as WebDeviceOrientationEvent);
      // Relative events can arrive alongside absolute readings on Android.
      if (!reading) return;
      window.clearTimeout(timeout);
      target = normalizeDegrees(reading.value);
      accuracy = getAccuracyLevel(event as WebDeviceOrientationEvent);
      source = reading.source;
      if (frame === null) {
        lastTime = performance.now();
        frame = window.requestAnimationFrame(animate);
      }
    };

    waitForCompass();
    document.addEventListener('visibilitychange', waitForCompass);
    window.addEventListener('deviceorientation', handleOrientation, true);
    window.addEventListener('deviceorientationabsolute', handleOrientation, true);

    removeListenersRef.current = () => {
      reset();
      document.removeEventListener('visibilitychange', waitForCompass);
      window.removeEventListener('deviceorientation', handleOrientation, true);
      window.removeEventListener(
        'deviceorientationabsolute',
        handleOrientation,
        true,
      );
    };
  }, []);

  const requestHeadingPermission = useCallback(async () => {
    const orientationEvent = getDeviceOrientationEvent();

    if (!orientationEvent) {
      setHeadingState((current) => ({
        ...current,
        permissionStatus: 'unsupported',
      }));
      return;
    }

    if (typeof orientationEvent.requestPermission === 'function') {
      try {
        const permission = await orientationEvent.requestPermission(true);

        if (permission !== 'granted') {
          setHeadingState((current) => ({
            ...current,
            permissionStatus: 'denied',
          }));
          return;
        }
      } catch (error) {
        setHeadingState((current) => ({
          ...current,
          error:
            error instanceof Error
              ? error.message
              : 'Compass permission request failed.',
          permissionStatus: 'denied',
        }));
        return;
      }
    }

    setHeadingState((current) => ({
      ...current,
      error: null,
      permissionStatus: 'granted',
    }));
    startListening();
  }, [startListening]);

  useEffect(() => {
    const orientationEvent = getDeviceOrientationEvent();

    if (!orientationEvent) {
      setHeadingState((current) => ({
        ...current,
        permissionStatus: 'unsupported',
      }));
      return undefined;
    }

    if (typeof orientationEvent.requestPermission !== 'function') {
      setHeadingState((current) => ({
        ...current,
        error: null,
        permissionStatus: 'granted',
      }));
      startListening();
    }

    return () => {
      removeListenersRef.current?.();
    };
  }, [startListening]);

  return {
    accuracy: headingState.accuracy,
    canRequestPermission: headingState.permissionStatus === 'prompt',
    heading: headingState.heading,
    headingSource: headingState.source,
    permissionStatus: headingState.permissionStatus,
    qiblaAngle,
    requestHeadingPermission,
    statusText: getHeadingStatusText(headingState),
  };
}
