"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        parameters: {
          sitekey: string;
          theme?: "light" | "dark";
          size?: "normal" | "compact";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

interface RecaptchaWidgetProps {
  onTokenChange: (token: string) => void;
  resetSignal?: number;
}

export default function RecaptchaWidget({
  onTokenChange,
  resetSignal = 0,
}: RecaptchaWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const onTokenChangeRef = useRef(onTokenChange);

  useEffect(() => {
    onTokenChangeRef.current = onTokenChange;
  }, [onTokenChange]);

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  const renderWidget = () => {
    if (
      !siteKey ||
      !containerRef.current ||
      widgetIdRef.current !== null ||
      containerRef.current.childElementCount > 0 ||
      !window.grecaptcha?.ready
    ) {
      return;
    }

    window.grecaptcha.ready(() => {
      if (
        !containerRef.current ||
        widgetIdRef.current !== null ||
        containerRef.current.childElementCount > 0 ||
        !window.grecaptcha?.render
      ) {
        return;
      }

      widgetIdRef.current = window.grecaptcha.render(containerRef.current, {
        sitekey: siteKey,
        theme: "light",
        callback: (token: string) => {
          onTokenChangeRef.current(token);
        },
        "expired-callback": () => {
          onTokenChangeRef.current("");
        },
        "error-callback": () => {
          onTokenChangeRef.current("");
        },
      });
    });
  };

  useEffect(() => {
    renderWidget();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siteKey]);

  useEffect(() => {
    if (resetSignal > 0 && widgetIdRef.current !== null && window.grecaptcha?.reset) {
      window.grecaptcha.reset(widgetIdRef.current);
      onTokenChangeRef.current("");
    }
  }, [resetSignal]);

  if (!siteKey) {
    return (
      <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-800 text-xs">
        reCAPTCHA site key is not configured.
      </div>
    );
  }

  return (
    <>
      <Script
        src="https://www.google.com/recaptcha/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={renderWidget}
      />
      <div className="overflow-x-auto">
        <div ref={containerRef} />
      </div>
    </>
  );
}
