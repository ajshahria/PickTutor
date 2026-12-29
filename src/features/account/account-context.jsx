'use client';
import { createContext, use, useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { authClient } from '@/lib/auth-client';
import { api, clearToken } from '@/lib/api-client';

const AccountContext = createContext(null);
export const useAccount = () => use(AccountContext);

const EMPTY = { role: 'user', tutor: null, favorites: [] };

/** Who is logged in, plus what the API knows about them (role, tutor profile, saved tutors). */
export function AccountProvider({ children }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const userId = session?.user.id;
  const [loaded, setLoaded] = useState({ userId: null, data: EMPTY });

  const refresh = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await api.get('/me');
      setLoaded({ userId, data });
    } catch {
      // The menu still works without these extras; pages show their own errors.
    }
  }, [userId]);

  useEffect(() => {
    let active = true;
    if (userId) {
      api.get('/me').then((data) => active && setLoaded({ userId, data })).catch(() => {});
    }
    return () => { active = false; };
  }, [userId]);

  const value = useMemo(() => {
    const data = userId && loaded.userId === userId ? loaded.data : EMPTY;

    const toggleFavorite = async (tutor) => {
      const saved = data.favorites.includes(tutor.id);
      const set = (favorites) => setLoaded({ userId, data: { ...data, favorites } });
      set(saved ? data.favorites.filter((id) => id !== tutor.id) : [...data.favorites, tutor.id]);
      try {
        await (saved ? api.delete(`/favorites/${tutor.slug}`) : api.put(`/favorites/${tutor.slug}`));
      } catch (error) {
        set(data.favorites);
        toast.error(error.message);
      }
    };

    const signOut = async () => {
      await authClient.signOut();
      clearToken();
      router.push('/');
      router.refresh();
    };

    return { user: session?.user || null, isPending, ...data, refresh, toggleFavorite, signOut };
  }, [session, userId, isPending, loaded, refresh, router]);

  return <AccountContext value={value}>{children}</AccountContext>;
}
