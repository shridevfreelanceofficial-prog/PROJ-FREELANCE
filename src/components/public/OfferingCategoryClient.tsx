"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  PackageCard,
  PublicCategory,
  PublicFooter,
  PublicHeader,
  PublicSubCategory,
} from "./OfferingClient";

export default function OfferingCategoryClient({ slug }: { slug: string }) {
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/public/services", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.categories || []);
      })
      .catch((err) => console.error("Failed to load category:", err))
      .finally(() => setLoading(false));
  }, []);

  let matchedCategory: PublicCategory | null = null;
  let matchedSubCategory: PublicSubCategory | null = null;
  let parentCategory: PublicCategory | null = null;

  for (const cat of categories) {
    if (cat.slug === slug) {
      matchedCategory = cat;
      break;
    }
    const sub = cat.subcategories.find((s) => s.slug === slug);
    if (sub) {
      matchedSubCategory = sub;
      parentCategory = cat;
      break;
    }
  }

  const activeItem = matchedCategory || matchedSubCategory;

  return (
    <div id="page">
      <div id="pageLoader">
        <div id="lottieLoader"></div>
      </div>

      <PublicHeader />

      <main className="site-main" id="smooth-wrapper">
        <div id="smooth-content" style={{ background: "#f4fbf9", color: "#1E2436" }}>
          <section
            className="key_sec"
            style={{
              padding: "140px 20px 64px",
              background: "linear-gradient(180deg,#0c181c 0%,#0f2228 60%,#0b1418 100%)",
              color: "#fff",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "url('/assets/images/offering-bg/Cinematic Neon Moonlit Tech Garden.png') center/cover no-repeat",
                opacity: 0.2,
                pointerEvents: "none",
              }}
            />
            <div className="container text-center" style={{ position: "relative", zIndex: 2, maxWidth: "900px" }}>
              <span
                style={{
                  display: "inline-block",
                  fontSize: "12px",
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  color: "#48b8c0",
                  marginBottom: "12px",
                }}
              >
                {parentCategory ? `${parentCategory.name} • Sub-Category` : "ShriDev Freelance • Service Category"}
              </span>
              <h1 style={{ color: "#fff", fontSize: "clamp(34px,5vw,60px)", fontWeight: 400, marginBottom: "14px" }}>
                {loading ? "Loading..." : activeItem ? activeItem.name : "Service Not Found"}
              </h1>
              {activeItem?.description && (
                <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.82)", maxWidth: "680px", margin: "0 auto" }}>
                  {activeItem.description}
                </p>
              )}
              <div style={{ marginTop: "24px", display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
                <Link
                  href="/offering"
                  style={{
                    padding: "10px 20px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.28)",
                    color: "#fff",
                    fontSize: "13px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  &larr; All Services
                </Link>
                {activeItem && (
                  <Link
                    href={`/service-enquiry?service=${encodeURIComponent(activeItem.name)}${
                      parentCategory ? `&parent=${encodeURIComponent(parentCategory.name)}` : ""
                    }`}
                    style={{
                      padding: "10px 22px",
                      borderRadius: "999px",
                      background: "#2A757B",
                      color: "#fff",
                      fontSize: "13px",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    Enquire About {activeItem.name}
                  </Link>
                )}
              </div>
            </div>
          </section>

          <section style={{ padding: "70px 20px", background: "#f4fbf9", color: "#1E2436" }}>
            <div className="container" style={{ maxWidth: "1140px" }}>
              {loading ? (
                <p className="text-center" style={{ color: "#475569" }}>Loading packages...</p>
              ) : !activeItem ? (
                <div className="text-center" style={{ padding: "40px 20px" }}>
                  <p style={{ fontSize: "16px", color: "#475569", marginBottom: "20px" }}>
                    This service category could not be found.
                  </p>
                  <Link
                    href="/offering"
                    style={{
                      background: "#2A757B",
                      color: "#fff",
                      padding: "12px 26px",
                      borderRadius: "999px",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    View All Services
                  </Link>
                </div>
              ) : (
                <>
                  {/* Direct packages */}
                  {activeItem.packages.length > 0 && (
                    <div className="row g-4 align-items-stretch">
                      {activeItem.packages.map((pkg) => (
                        <PackageCard
                          key={pkg.id}
                          pkg={pkg}
                          categoryName={activeItem.name}
                          parentName={parentCategory?.name}
                        />
                      ))}
                    </div>
                  )}

                  {/* Sub-categories if viewing a parent category */}
                  {matchedCategory &&
                    matchedCategory.subcategories.map((sub) => (
                      <div key={sub.id} style={{ marginTop: matchedCategory.packages.length > 0 ? "56px" : "0" }}>
                        <div
                          style={{
                            marginBottom: "24px",
                            paddingBottom: "12px",
                            borderBottom: "1px solid #d5e5e2",
                          }}
                        >
                          <h2 style={{ fontSize: "28px", color: "#1E2436", margin: 0 }}>{sub.name}</h2>
                          {sub.description && (
                            <p style={{ fontSize: "14px", color: "#475569", margin: "6px 0 0" }}>
                              {sub.description}
                            </p>
                          )}
                        </div>
                        {sub.packages.length > 0 ? (
                          <div className="row g-4 align-items-stretch">
                            {sub.packages.map((pkg) => (
                              <PackageCard
                                key={pkg.id}
                                pkg={pkg}
                                categoryName={sub.name}
                                parentName={matchedCategory.name}
                              />
                            ))}
                          </div>
                        ) : (
                          <div
                            style={{
                              padding: "24px",
                              borderRadius: "16px",
                              background: "#fff",
                              border: "1px solid #e2ecea",
                              display: "flex",
                              flexWrap: "wrap",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: "12px",
                            }}
                          >
                            <span style={{ fontSize: "14px", color: "#475569" }}>
                              Custom {sub.name} packages tailored to your business needs.
                            </span>
                            <Link
                              href={`/service-enquiry?service=${encodeURIComponent(sub.name)}&parent=${encodeURIComponent(matchedCategory.name)}`}
                              style={{
                                background: "#2A757B",
                                color: "#fff",
                                padding: "10px 20px",
                                borderRadius: "999px",
                                fontSize: "13px",
                                fontWeight: 600,
                                textDecoration: "none",
                              }}
                            >
                              Enquire Now &rarr;
                            </Link>
                          </div>
                        )}
                      </div>
                    ))}

                  {activeItem.packages.length === 0 &&
                    (!matchedCategory || matchedCategory.subcategories.length === 0) && (
                      <div
                        style={{
                          padding: "40px 28px",
                          borderRadius: "18px",
                          background: "#fff",
                          border: "1px solid #e2ecea",
                          textAlign: "center",
                        }}
                      >
                        <p style={{ fontSize: "15px", color: "#475569", marginBottom: "20px" }}>
                          No fixed packages listed under {activeItem.name} yet. Submit an enquiry for a custom quote.
                        </p>
                        <Link
                          href={`/service-enquiry?service=${encodeURIComponent(activeItem.name)}${
                            parentCategory ? `&parent=${encodeURIComponent(parentCategory.name)}` : ""
                          }`}
                          style={{
                            background: "#2A757B",
                            color: "#fff",
                            padding: "12px 28px",
                            borderRadius: "999px",
                            fontWeight: 600,
                            textDecoration: "none",
                          }}
                        >
                          Request Custom Quote &rarr;
                        </Link>
                      </div>
                    )}
                </>
              )}
            </div>
          </section>

          <PublicFooter categories={categories} />
        </div>
      </main>

      <div className="fixed_btn" style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
        <a
          href="https://wa.me/917045332855?text=Hi%20ShriDev%20Freelance%2C%20I%20would%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp ShriDev Freelance"
          className="fab-circle fab-whatsapp"
        >
          <i className="bi bi-whatsapp"></i>
        </a>
        <a
          href="tel:+917045332855"
          aria-label="Call 7045332855"
          title="Call 7045332855"
          className="fab-circle fab-call"
        >
          <i className="bi bi-telephone-fill"></i>
        </a>
      </div>
    </div>
  );
}
