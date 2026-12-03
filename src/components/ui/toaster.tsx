"use client";

import { Toaster as SonnerToaster } from "sonner";

/** App-level toast host for clipboard and status feedback. */
export function Toaster() {
  return <SonnerToaster position="bottom-right" theme="system" closeButton />;
}
