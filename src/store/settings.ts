import { create } from 'zustand';

interface SettingsState {
  username: string;
  region: string;
  prefecture: string;
  setSettings: (settings: Partial<SettingsState>) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  username: '',
  region: '',
  prefecture: '',
  setSettings: (settings) => set((state) => ({ ...state, ...settings })),
}));
