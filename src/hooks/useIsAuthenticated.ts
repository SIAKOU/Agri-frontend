import { useAuthStore } from '@/store/auth';

export const useIsAuthenticated = () => {
  const user = useAuthStore(s => s.user);
  return !!user;
};
