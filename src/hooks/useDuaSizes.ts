import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const key = 'mysalah:dua-sizes';
export const defaults = { arabic: 28, text: 17 };
export const limits = {
  arabic: { min: 20, max: 48, step: 4 },
  text: { min: 15, max: 27, step: 2 },
};

type Sizes = typeof defaults;

function validSize(field: keyof Sizes, value: unknown) {
  const { min, max, step } = limits[field];
  return typeof value === 'number' && value >= min && value <= max && (value - min) % step === 0
    ? value : defaults[field];
}

export function useDuaSizes() {
  const [sizes, setSizes] = useState<Sizes | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(key).then(raw => {
      if (!active || !raw) return;
      const saved = JSON.parse(raw);
      setSizes(current => current ?? {
        arabic: validSize('arabic', saved?.arabic),
        text: validSize('text', saved?.text),
      });
    }).catch(() => { /* Keep defaults if unavailable or invalid. */ });
    return () => { active = false; };
  }, []);

  function save(next: Sizes) {
    setSizes(next);
    AsyncStorage.setItem(key, JSON.stringify(next))
      .then(() => setFailed(false))
      .catch(() => setFailed(true));
  }

  return { sizes: sizes ?? defaults, save, failed };
}
