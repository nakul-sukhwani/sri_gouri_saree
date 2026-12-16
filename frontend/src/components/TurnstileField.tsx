"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
        }
      ) => string;
      reset?: (widgetId: string) => void;
    };
  }
}

export function TurnstileField({
  onToken,
  theme = "auto",
}: {
  onToken: (token: string) => void;
  theme?: "light" | "dark" | "auto";
}) {
  const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY ?? "";
  const isDummyOrUnset = !sitekey || sitekey.startsWith("1x00000000000000000000");
  const isProd = process.env.NEXT_PUBLIC_SITE_ENV === "production";
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (isDummyOrUnset && !isProd) {
      onToken("dev-turnstile-token");
    }
  }, [isDummyOrUnset, isProd, onToken]);

  function mountWidget() {
    if (!boxRef.current || !window.turnstile || widgetIdRef.current) return;
    widgetIdRef.current = window.turnstile.render(boxRef.current, {
      sitekey,
      theme,
      callback: (token) => onToken(token),
      "expired-callback": () => onToken(""),
      "error-callback": () => onToken(""),
    });
  }

  useEffect(() => {
    if (!isDummyOrUnset) mountWidget();
  });

  if (isDummyOrUnset && !isProd) return null;

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={mountWidget}
      />
      <div ref={boxRef} className="min-h-[65px]" />
    </>
  );
}
