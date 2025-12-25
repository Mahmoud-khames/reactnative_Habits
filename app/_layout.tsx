import { AuthProvider, useAuth } from "@/lib/auth-context";
import { Stack, useRouter, useSegments } from "expo-router";
import React, { useEffect } from "react";
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";

function RouteGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const segments = useSegments();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!user && segments[0] !== "auth" && !isLoading) {
      router.replace("/auth");
    }
  }, [user , segments, router, isLoading]);
  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      {/* <PaperProvider> */}
        <SafeAreaProvider>
          <RouteGuard>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              {/* <Stack.Screen name="index" options={{ title: "Home " }} /> */}
            </Stack>
          </RouteGuard>
        </SafeAreaProvider>
      {/* </PaperProvider> */}
    </AuthProvider>
  );
}
