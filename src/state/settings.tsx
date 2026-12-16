import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { factorFor, FontScaleKey } from '../theme/typography';

// 기기에 저장하는 값은 화면 설정뿐이에요. 개인정보·대화 내용은 여기 저장하지 않습니다.
const STORAGE_KEY = 'ttaradul.settings.v1';

type Settings = { fontScale: FontScaleKey };
const DEFAULTS: Settings = { fontScale: 'xlarge' }; // 어르신 기본값: 매우 크게

type Ctx = Settings & {
  setFontScale: (k: FontScaleKey) => void;
  /** 기준 글씨 크기에 배율을 곱한 값 */
  fs: (base: number) => number;
};

const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const parsed = JSON.parse(raw) as Partial<Settings>;
        if (parsed.fontScale === 'normal' || parsed.fontScale === 'large' || parsed.fontScale === 'xlarge') {
          setSettings({ fontScale: parsed.fontScale });
        }
      })
      .catch(() => {});
  }, []);

  const setFontScale = useCallback((fontScale: FontScaleKey) => {
    setSettings({ fontScale });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ fontScale })).catch(() => {});
  }, []);

  const value = useMemo<Ctx>(() => {
    const f = factorFor(settings.fontScale);
    return { ...settings, setFontScale, fs: (base) => Math.round(base * f) };
  }, [settings, setFontScale]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
