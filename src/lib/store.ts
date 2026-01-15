import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
    accountId: string;
    apiToken: string;
    setCredentials: (id: string, token: string) => void;
    isConfigured: () => boolean;
    clearCredentials: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            accountId: '',
            apiToken: '',
            setCredentials: (id, token) => set({ accountId: id, apiToken: token }),
            isConfigured: () => !!get().accountId && !!get().apiToken,
            clearCredentials: () => set({ accountId: '', apiToken: '' }),
        }),
        {
            name: 'media-vault-auth',
        }
    )
);

interface AppState {
    sidebarOpen: boolean;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
    sidebarOpen: true,
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
