"use client";

import "@rainbow-me/rainbowkit/styles.css";

import { RainbowKitProvider, midnightTheme } from "@rainbow-me/rainbowkit";

import { WagmiProvider, State } from "wagmi";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { config } from "../config/rainbow-kit-config";
import React from "react";



const myTheme = midnightTheme({
  accentColor: "var(--third-bg-colors)",
});

export function Providers({ children, initialState }: { children: React.ReactNode, initialState?: State }) {
  const [queryClient] = React.useState(() => new QueryClient());

  return (
    <WagmiProvider config={config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={myTheme}>{children}</RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
