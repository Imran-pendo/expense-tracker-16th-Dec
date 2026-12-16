import { useEffect, useRef } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthContext } from "@/features/auth/hooks/auth-context";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { getSession } from "@/lib/session";
import type { User, Workspace } from "@/types";

interface ProvidersProps {
  children: React.ReactNode;
}

function usePendoIdentity(user: User | null, workspace: Workspace | null) {
  const wasSignedIn = useRef(false);

  useEffect(() => {
    if (!user) {
      // The user signed out: reset to a fresh anonymous visitor.
      if (wasSignedIn.current) pendo.clearSession();
      wasSignedIn.current = false;
      return;
    }

    wasSignedIn.current = true;
    pendo.identify({
      visitor: {
        id: user.id,
        full_name: user.displayName,
        username: user.username,
        displayName: user.displayName,
        createdAt: user.createdAt,
        workspaceId: getSession()?.workspaceId ?? "",
      },
      ...(workspace
        ? {
            account: {
              id: workspace.id,
              name: workspace.name,
              currency: workspace.currency,
              locale: workspace.locale,
              createdAt: workspace.createdAt,
            },
          }
        : {}),
    });
  }, [user, workspace]);
}

function AuthProvider({ children }: ProvidersProps) {
  const auth = useAuth();
  usePendoIdentity(auth.user, auth.workspace);
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <TooltipProvider>
      <AuthProvider>
        {children}
        <Toaster richColors position="top-right" />
      </AuthProvider>
    </TooltipProvider>
  );
}
