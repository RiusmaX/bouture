import { create } from 'zustand';
import type { LoginInput, User } from '@bouture/shared';
import { apiFetch } from '@/lib/api';

// Le store de la session : l'état, et les fonctions qui le changent.
// « restoring » : au démarrage, on ne sait pas encore si le cookie de session est valide.
interface AuthStore {
  status: 'restoring' | 'anonymous' | 'authenticated';
  user: User | null;
  restore: () => Promise<void>;
  login: (input: LoginInput) => Promise<void>;
  logout: () => Promise<void>;
  expire: () => void;
}

export const useAuth = create<AuthStore>()((set) => ({
  status: 'restoring',
  user: null,

  // Le cookie est invisible pour le JavaScript : on demande à l'API qui est connecté
  restore: async () => {
    try {
      const user = await apiFetch<User>('/auth/me');
      set({ status: 'authenticated', user });
    } catch {
      set({ status: 'anonymous', user: null });
    }
  },

  login: async (input) => {
    const user = await apiFetch<User>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    set({ status: 'authenticated', user });
  },

  logout: async () => {
    await apiFetch<void>('/auth/logout', { method: 'POST' }).catch(() => undefined);
    set({ status: 'anonymous', user: null });
  },

  // Appelée par le cache de requêtes quand l'API répond 401 : la session a expiré
  expire: () => set({ status: 'anonymous', user: null }),
}));
