import { useEffect, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable-client";

export type VyzunProfile = {
  id: string;
  username: string;
  display_name: string;
  bio: string;
  avatar_url: string | null;
  is_verified: boolean;
  is_private: boolean;
  vibers_count: number;
  vibing_count: number;
  language: string;
  currency: string;
  country_code: string | null;
};

/** The signed-in person as the app sees them. Only `id` is always present. */
export type VyzunSession = { user: { id: string; email: string | null; name: string | null } };

export const PROFILE_FIELDS = "id, username, display_name, bio, avatar_url, is_verified, is_private, vibers_count, vibing_count, language, currency, country_code";
export const myProfileKey = (userId?: string) => ["my-profile", userId] as const;

async function readProfile(userId: string) {
  const { data, error } = await supabase.from("profiles").select(PROFILE_FIELDS).eq("id", userId).maybeSingle();
  if (error) throw error;
  return (data as VyzunProfile | null) ?? null;
}

/** Shared session read; sign-in itself lives on the hosted sign-in pages. */
export function useVyzunSession() {
  const { data, isPending } = lovable.auth.useSession();
  const cache = useQueryClient();
  const userId = data?.user.id;
  const email = data?.user.email ?? null;
  const name = data?.user.name ?? null;
  const session = useMemo<VyzunSession | null>(() => (userId ? { user: { id: userId, email, name } } : null), [userId, email, name]);
  const profile = useQuery({
    queryKey: myProfileKey(userId),
    enabled: !!userId,
    staleTime: 60_000,
    queryFn: async () => {
      const id = userId ?? "";
      const found = await readProfile(id);
      if (found) return found;
      // Sign-in normally creates the profile; this covers a session that predates it.
      const { error } = await supabase.rpc("ensure_my_profile");
      if (error) throw error;
      return readProfile(id);
    },
  });

  // A different account must never see the previous one's cached profile.
  useEffect(() => { if (!userId && !isPending) cache.removeQueries({ queryKey: ["my-profile"] }); }, [userId, isPending, cache]);

  return { session, profile: userId ? (profile.data ?? null) : null, loading: isPending, isAuthenticated: !!session };
}
