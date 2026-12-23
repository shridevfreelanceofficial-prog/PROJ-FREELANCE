"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const VENDOR_SCRIPTS = [
  "https://code.jquery.com/jquery-3.7.1.min.js",
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollSmoother.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollToPlugin.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.9.6/lottie.min.js",
  "https://cdn.jsdelivr.net/npm/three@0.157.0/build/three.min.js",
  "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js",
];

function getPageScript(pathname: string): string | null {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return "/assets/home-scripts.js?v=32";
  const slug = clean.slice(1);
  if (["about-us", "offering", "contact-us", "career"].includes(slug)) {
    return `/assets/pages/${slug}-scripts.js?v=32`;
  }
  return null;
}

function loadScript(src: string, forceReload = false): Promise<void> {
  return new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing && !forceReload) {
      resolve();
      return;
    }
    if (existing && forceReload) {
      existing.remove();
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => resolve();
    document.body.appendChild(s);
  });
}

export default function LegacyScripts() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanPath = pathname.replace(/\/+$/, "") || "/";
    if (cleanPath === "/") {
      document.body.className = "home wp-singular page-template-default page page-id-8";
    } else {
      document.body.className = "wp-singular page-template-default page";
    }

    let cancelled = false;

    async function boot() {
      for (const src of VENDOR_SCRIPTS) {
        if (cancelled) return;
        await loadScript(src, false);
      }
      if (cancelled) return;
      const cleanPath = pathname.replace(/\/+$/, "") || "/";
      const mainScript =
        cleanPath === "/offering"
          ? "/assets/js/offer-custom.js?v=32"
          : "/assets/js/custom.js?v=32";
      await loadScript(mainScript, true);
      if (cancelled) return;
      await loadScript("/assets/js/loader.js?v=32", true);

      const pageScript = getPageScript(pathname);
      if (pageScript && !cancelled) {
        await loadScript(pageScript, true);
      }

      // Refresh ScrollTrigger once videos load metadata so pinned heights are exact
      document.querySelectorAll("video").forEach((vid) => {
        vid.addEventListener("loadedmetadata", () => {
          const st = (window as unknown as { ScrollTrigger?: { refresh: () => void } })
            .ScrollTrigger;
          if (st) st.refresh();
        });
      });
    }

    boot();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
