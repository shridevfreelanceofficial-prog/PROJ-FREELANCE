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

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function hydrateNavbarServicesMenu() {
  try {
    const res = await fetch("/api/public/services", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    const categories = Array.isArray(data?.categories) ? data.categories : [];
    if (categories.length === 0) return;

    const menus = document.querySelectorAll(".offer_menu > ul");
    if (menus.length === 0) return;

    const html = [
      `<li class="for-mmenu menu-item"><a href="/offering"><span>View All</span></a></li>`,
      ...categories.map((cat: { name: string; slug: string; subcategories?: { name: string; slug: string }[] }) => {
        const subs = Array.isArray(cat.subcategories) ? cat.subcategories : [];
        if (subs.length > 0) {
          return `<li class="menu-item nested-service-item">
            <a href="/offering/${encodeURIComponent(cat.slug)}">
              <span>${escapeHtml(cat.name)}</span>
              <i class="bi bi-chevron-right nested-arrow"></i>
            </a>
            <div class="nested-service-submenu">
              ${subs
                .map(
                  (sub) =>
                    `<a href="/offering/${encodeURIComponent(sub.slug)}"><span>${escapeHtml(sub.name)}</span></a>`
                )
                .join("")}
            </div>
          </li>`;
        }
        return `<li class="menu-item">
          <a href="/offering/${encodeURIComponent(cat.slug)}"><span>${escapeHtml(cat.name)}</span></a>
        </li>`;
      }),
    ].join("");

    menus.forEach((ul) => {
      ul.innerHTML = html;
    });
  } catch (err) {
    console.warn("Navbar services hydration skipped:", err);
  }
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
      void hydrateNavbarServicesMenu();

      for (const src of VENDOR_SCRIPTS) {
        if (cancelled) return;
        await loadScript(src, false);
      }
      if (cancelled) return;
      const cleanPath = pathname.replace(/\/+$/, "") || "/";
      const mainScript =
        cleanPath === "/offering" || cleanPath.startsWith("/offering/")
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
