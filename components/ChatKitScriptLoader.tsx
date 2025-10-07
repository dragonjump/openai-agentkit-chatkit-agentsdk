"use client";

import Script from "next/script";

export default function ChatKitScriptLoader() {
  const src = "https://cdn.platform.openai.com/deployments/chatkit/chatkit.js";

  const handleLoad = () => {
    try {
      console.info("chatkit script loaded");
      window.dispatchEvent(new CustomEvent("chatkit-script-loaded"));
    } catch (e) {
      // ignore
    }
  };

  const handleError = (ev: any) => {
    try {
      console.error("chatkit script failed to load", ev);
      const detail = (ev && ev.message) || "unknown error";
      window.dispatchEvent(
        new CustomEvent("chatkit-script-error", { detail })
      );
    } catch (e) {
      // ignore
    }
  };

  return (
    <Script
      src={src}
      strategy="beforeInteractive"
      onLoad={handleLoad}
      onError={handleError}
    />
  );
}
