"use client"

import * as React from "react";
import { NextUIProvider } from "@nextui-org/system";
import NextTopLoader from "nextjs-toploader";
import { useRouter } from "next/navigation";
// import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ThemeProviderProps } from "next-themes";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { SessionProvider } from "next-auth/react";
import { setupAxios } from "@/client-api";
import { PhotoProvider } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import localizedFormat from "dayjs/plugin/localizedFormat";
import "dayjs/locale/fr";

export interface ProvidersProps {
  children: React.ReactNode;
  themeProps?: ThemeProviderProps;
}

const queryClient = new QueryClient();
const AUTH_URL = `${process.env.AUTH_URL}`;
// Activer le plugin relativeTime
dayjs.extend(relativeTime);
dayjs.extend(localizedFormat);
dayjs.locale("fr");

export function Providers({ children, themeProps }: ProvidersProps) {
  setupAxios();
  const router = useRouter();

  return (
    <NextUIProvider navigate={router.push}>
      {/* <NextThemesProvider {...themeProps}> */}
      {/* <ProSidebarProvider> */}
      <QueryClientProvider client={queryClient}>
        <SessionProvider baseUrl={AUTH_URL} basePath="/next/api/auth">
          <Toaster />
          <NextTopLoader
            color="#ef4444"
            initialPosition={0.2}
            crawlSpeed={200}
            height={8}
            crawl={true}
            showSpinner={true}
            easing="ease"
            speed={200}
            shadow="0 0 10px #ef4444,0 0 5px #ef4444"
            template='<div class="bar" role="bar"><div class="peg"></div></div> 
                    <div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
            zIndex={1600}
            showAtBottom={false}
          />
          <PhotoProvider maskOpacity={0.7}>{children}</PhotoProvider>
        </SessionProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
      {/* </ProSidebarProvider> */}
      {/* </NextThemesProvider> */}
    </NextUIProvider>
  );
}
