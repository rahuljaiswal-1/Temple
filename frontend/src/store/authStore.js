import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
     persist(
          (set, get) => ({
               user: null,
               token: null,
               setAuth: (user, token) => set({ user, token }),
               logout: () => set({ user: null, token: null }),
               isAdmin: () => {
                    const state = get();
                    return state.user?.role === 'admin' || state.user?.role === 'super_admin';
               },
               isSuperAdmin: () => {
                    const state = get();
                    return state.user?.role === 'super_admin';
               },
               hasRole: (role) => {
                    const state = get();
                    return state.user?.role === role;
               }
          }),
          {
               name: 'auth-storage',
          }
     )
);
