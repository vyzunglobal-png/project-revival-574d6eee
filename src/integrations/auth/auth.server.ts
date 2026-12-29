// Created by the Lovable Auth integration. Edit to tune SDK options; it is
// only re-created when deleted.
import { createAuthServer, type AuthServer } from "@lovable.dev/lovable-auth-js/server";

import { AUTH_SETUP } from "@/integrations/auth/setup";

let instance: AuthServer | null = null;

export function getAuth(): AuthServer {
  if (!instance) {
    instance = createAuthServer({
      setup: AUTH_SETUP,
      trustRequestOrigin: true,
      errorURL: "/",
      hooks: {
        session: {
          create: {
            // Replaces the old signup trigger: every sign-in makes sure the person has a profile,
            // preferences and the basic role. Idempotent, and never blocks sign-in.
            before: async ({ user }) => {
              try {
                const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
                const { error } = await supabaseAdmin.rpc("ensure_user_profile", {
                  _user_id: user.id,
                  _email: user.email ?? "",
                  _name: user.name ?? "",
                });
                if (error) console.error("Could not prepare the profile at sign-in", error.message);
              } catch (error) {
                console.error("Could not prepare the profile at sign-in", error);
              }
            },
          },
        },
      },
    });
  }
  return instance;
}
