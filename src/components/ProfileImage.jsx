"use client";

import React, { useState } from "react";
import { API_BASE } from "@/src/config/api";

function resolveImageUrl(src) {
  if (src && typeof src === 'object' && typeof src.src === 'string') src = src.src;
  if (typeof src === 'string' && src.startsWith('/_next/')) return src;
  if (typeof src !== "string" || !src.trim()) return null;
  try {
    const apiOrigin = new URL(API_BASE).origin;
    const url = new URL(src, `${apiOrigin}/`);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    // Local Laravel can return APP_URL=localhost even when Herd serves storage on its .test host.
    if (["localhost", "127.0.0.1"].includes(url.hostname) && url.pathname.startsWith("/storage/") && new URL(apiOrigin).hostname === "growsnap_api.test") {
      return `${apiOrigin}${url.pathname}${url.search}`;
    }
    return url.href;
  } catch {
    return null;
  }
}

export default function ProfileImage({ src, alt = "", fallback = null, onError, ...props }) {
  const url = resolveImageUrl(src);
  const [failedUrl, setFailedUrl] = useState(null);
  if (!url || failedUrl === url) return fallback;
  // Native images avoid optimizer host restrictions taking down the whole card.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={alt} src={url} onError={(event) => { setFailedUrl(url); onError?.(event); }} />;
}
