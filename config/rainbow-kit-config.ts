"use client";

import "@rainbow-me/rainbowkit/styles.css";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";

import { sepolia } from "wagmi/chains";

import { cookieStorage, createStorage } from "wagmi";

export const config = getDefaultConfig({
    appName: "NFT Gift",
    projectId: `${process.env.REOWN_PROJECT_ID}`,
    chains: [sepolia],
    ssr: true,
    storage: createStorage({
        storage: cookieStorage,
    }),
});