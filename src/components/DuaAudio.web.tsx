import { useEffect, useRef, useState } from 'react';
import { colors } from '../theme';

export function DuaAudio({ src, title }: { src: string; title: string }) {
  const player = useRef<HTMLAudioElement>(null);
  const [repeat, setRepeat] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = player.current;
    return () => audio?.pause();
  }, []);

  function changeSpeed() {
    const audio = player.current;
    if (!audio) return;
    const next = speed === 1 ? 0.75 : 1;
    audio.defaultPlaybackRate = next;
    audio.playbackRate = next;
    setSpeed(next);
  }

  return (
    <div style={{ marginTop: 12, fontFamily: 'system-ui, sans-serif', color: colors.accentDeep }}>
      <audio
        ref={player}
        aria-label={title + ' recitation'}
        src={src}
        controls
        preload="metadata"
        loop={repeat}
        onRateChange={event => setSpeed(event.currentTarget.playbackRate)}
        onError={() => setFailed(true)}
        onLoadedMetadata={() => setFailed(false)}
        style={{ display: 'block', width: '100%', minWidth: 0 }}
      />
      {failed ? (
        <div role="alert">
          Recording unavailable.{' '}
          <button style={button} onClick={() => player.current?.load()}>Retry</button>
        </div>
      ) : (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
          <button style={button} onClick={changeSpeed} aria-label={`Playback speed ${speed}×`}>
            Speed {speed}×
          </button>
          <button
            style={{ ...button, background: repeat ? colors.accentDeep : colors.surfaceWarm,
              color: repeat ? colors.onAccent : colors.accentDeep }}
            aria-pressed={repeat}
            onClick={() => setRepeat(value => !value)}
          >
            Repeat {repeat ? 'on' : 'off'}
          </button>
        </div>
      )}
    </div>
  );
}

const button = {
  border: 0, borderRadius: 22, padding: '0 14px', minHeight: 44,
  background: colors.surfaceWarm, color: colors.accentDeep,
  fontSize: 14, fontWeight: 600, cursor: 'pointer',
};
