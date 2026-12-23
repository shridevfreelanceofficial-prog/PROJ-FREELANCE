"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import PackageIcon from "@/components/PackageIcon";

export interface PublicPackage {
  id: string;
  category_id: string | null;
  service_type: string;
  name: string;
  slug: string;
  price: string;
  price_period: string;
  description: string;
  features: string[] | string;
  popular: boolean;
  popular_badge_text: string | null;
  icon_type: string;
  thumbnail_url?: string | null;
  sort_order: number;
}

export interface PublicSubCategory {
  id: string;
  parent_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  packages: PublicPackage[];
}

export interface PublicCategory {
  id: string;
  parent_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  packages: PublicPackage[];
  subcategories: PublicSubCategory[];
}

function parseFeatures(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(String) : [raw];
    } catch {
      return [raw];
    }
  }
  return [];
}

export function PackageCard({
  pkg,
  categoryName,
  parentName,
  darkSection,
}: {
  pkg: PublicPackage;
  categoryName: string;
  parentName?: string;
  darkSection?: boolean;
}) {
  const feats = parseFeatures(pkg.features);
  const enquiryHref = parentName
    ? `/service-enquiry?service=${encodeURIComponent(categoryName)}&parent=${encodeURIComponent(parentName)}&plan=${encodeURIComponent(pkg.name)}`
    : `/service-enquiry?service=${encodeURIComponent(categoryName)}&plan=${encodeURIComponent(pkg.name)}`;

  const isHighlighted = pkg.popular;

  if (darkSection) {
    return (
      <div className="col-lg-4 offer-anim-card">
        <div
          style={{
            background: isHighlighted ? "#102229" : "#111b24",
            borderRadius: "18px",
            overflow: "hidden",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            border: isHighlighted ? "2px solid #2A757B" : "1px solid rgba(72,184,192,0.2)",
            boxShadow: isHighlighted ? "0 20px 44px rgba(42,117,123,0.22)" : "none",
          }}
        >
          {isHighlighted && (
            <span
              style={{
                position: "absolute",
                top: "14px",
                right: "18px",
                zIndex: 2,
                background: "#2A757B",
                color: "#fff",
                fontSize: "11px",
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: "999px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
              }}
            >
              {pkg.popular_badge_text || "Most Popular"}
            </span>
          )}
          {pkg.thumbnail_url && (
            <div style={{ width: "100%", height: "190px", overflow: "hidden", background: "#091317", borderBottom: "1px solid rgba(72,184,192,0.16)" }}>
              <img
                src={pkg.thumbnail_url}
                alt={pkg.name}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          )}
          <div style={{ padding: "30px 28px 34px", flex: 1, display: "flex", flexDirection: "column" }}>
            {!pkg.thumbnail_url && (
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "12px",
                  background: "rgba(72,184,192,0.14)",
                  border: "1px solid rgba(72,184,192,0.28)",
                  color: "#48b8c0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "14px",
                }}
              >
                <PackageIcon type={pkg.icon_type || "sparkles"} className="w-6 h-6" />
              </div>
            )}
            <h3 style={{ fontSize: "22px", fontWeight: 600, color: "#fff" }}>{pkg.name}</h3>
            <div style={{ fontSize: "34px", fontWeight: 700, color: "#48b8c0", margin: "10px 0" }}>
              ₹{pkg.price}{" "}
              <span style={{ fontSize: "14px", fontWeight: 400, color: "#94a3b8" }}>
                {pkg.price_period || "/ project"}
              </span>
            </div>
            <p style={{ fontSize: "14px", color: "#cbd5e1", marginBottom: "20px" }}>
              {pkg.description}
            </p>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.14em",
                fontWeight: 700,
                color: "#94a3b8",
                marginBottom: "12px",
              }}
            >
              INCLUDED FEATURES
            </div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "0 0 28px",
                display: "grid",
                gap: "10px",
                fontSize: "14px",
                color: "#e2e8f0",
              }}
            >
              {feats.map((f, i) => (
                <li key={i}>&#10003; {f}</li>
              ))}
            </ul>
            <Link
              href={enquiryHref}
              style={{
                marginTop: "auto",
                background: isHighlighted ? "#2A757B" : "#1E2436",
                color: "#fff",
                textAlign: "center",
                padding: "13px 20px",
                borderRadius: "999px",
                fontWeight: 600,
                textDecoration: "none",
                border: isHighlighted ? "none" : "1px solid #2A757B",
              }}
            >
              Choose {pkg.name}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="col-lg-4 offer-anim-card">
      <div
        style={{
          background: isHighlighted ? "#0f172a" : "#fff",
          color: isHighlighted ? "#fff" : "#1E2436",
          borderRadius: "18px",
          overflow: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          boxShadow: isHighlighted
            ? "0 20px 44px rgba(15,23,42,0.28)"
            : "0 12px 32px rgba(30,36,54,0.06)",
          border: isHighlighted ? "2px solid #2A757B" : "1px solid #e2ecea",
        }}
      >
        {isHighlighted && (
          <span
            style={{
              position: "absolute",
              top: "14px",
              right: "18px",
              zIndex: 2,
              background: "#2A757B",
              color: "#fff",
              fontSize: "11px",
              fontWeight: 600,
              padding: "4px 12px",
              borderRadius: "999px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
            }}
          >
            {pkg.popular_badge_text || "Most Popular"}
          </span>
        )}
        {pkg.thumbnail_url && (
          <div
            style={{
              width: "100%",
              height: "190px",
              overflow: "hidden",
              background: isHighlighted ? "#0b1220" : "#eef6f4",
              borderBottom: isHighlighted ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e2ecea",
            }}
          >
            <img
              src={pkg.thumbnail_url}
              alt={pkg.name}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
        )}
        <div style={{ padding: "30px 28px 34px", flex: 1, display: "flex", flexDirection: "column" }}>
          {!pkg.thumbnail_url && (
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                background: isHighlighted ? "rgba(72,184,192,0.16)" : "rgba(42,117,123,0.1)",
                border: isHighlighted ? "1px solid rgba(72,184,192,0.28)" : "1px solid rgba(42,117,123,0.2)",
                color: isHighlighted ? "#48b8c0" : "#2A757B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "14px",
              }}
            >
              <PackageIcon type={pkg.icon_type || "sparkles"} className="w-6 h-6" />
            </div>
          )}
          <h3
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: isHighlighted ? "#fff" : "#1E2436",
            }}
          >
            {pkg.name}
          </h3>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 700,
              color: isHighlighted ? "#48b8c0" : "#2A757B",
              margin: "10px 0",
            }}
          >
            ₹{pkg.price}{" "}
            <span
              style={{
                fontSize: "14px",
                fontWeight: 400,
                color: isHighlighted ? "#94a3b8" : "#64748b",
              }}
            >
              {pkg.price_period || "/ project"}
            </span>
          </div>
          <p
            style={{
              fontSize: "14px",
              color: isHighlighted ? "#cbd5e1" : "#475569",
              marginBottom: "20px",
            }}
          >
            {pkg.description}
          </p>
          <div
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              fontWeight: 700,
              color: isHighlighted ? "#94a3b8" : "#64748b",
              marginBottom: "12px",
            }}
          >
            WHAT&apos;S INCLUDED
          </div>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "0 0 28px",
              display: "grid",
              gap: "10px",
              fontSize: "14px",
              color: isHighlighted ? "#e2e8f0" : "#334155",
            }}
          >
            {feats.map((f, i) => (
              <li key={i}>&#10003; {f}</li>
            ))}
          </ul>
          <Link
            href={enquiryHref}
            style={{
              marginTop: "auto",
              background: isHighlighted ? "#2A757B" : "#1E2436",
              color: "#fff",
              textAlign: "center",
              padding: "13px 20px",
              borderRadius: "999px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Choose {pkg.name}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function PublicHeader() {
  return (
    <header className="headerArea">
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12">
            <div className="headerWrapper">
              <a href="/" className="brandLogo">
                <span className="shridev-brand-wrap">
                  <img src="/assets/images/shridev-logo.png" alt="ShriDev Freelance" />
                  <span className="shridev-wordmark">
                    <span className="c-dark">Shri</span>
                    <span className="c-teal">Dev</span>{" "}
                    <span className="c-dark">Freelance</span>
                  </span>
                </span>
              </a>

              <div className="menuWrapper">
                <ul className="menunav">
                  <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children hasdropdown">
                    <div className="dropdowntitlle">
                      <a href="/offering">
                        <span>
                          Our Services <i className="bi bi-chevron-down"></i>
                        </span>
                      </a>
                      <img src="/assets/images/arrowdown.svg" alt="" />
                    </div>
                    <div className="offer_menu">
                      <ul>
                        <li className="for-mmenu menu-item">
                          <a href="/offering"><span>View All</span></a>
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li className="menu-item">
                    <a href="/our-projects"><span>Our Projects</span></a>
                  </li>
                  <li className="menu-item">
                    <a href="/build-with-us"><span>Build with Us</span></a>
                  </li>
                  <li className="menu-item">
                    <a href="/about-us"><span>About Us</span></a>
                  </li>
                  <li className="menu-item">
                    <a href="/certificate-verification"><span>Verify Certificate</span></a>
                  </li>
                  <li className="menu-item mobcontact">
                    <a href="/contact-us"><span>Contact Us</span></a>
                  </li>
                </ul>
                <a href="/contact-us" className="btn BtnPrimary">
                  <span>Contact Us</span>
                </a>
              </div>
              <div className="toogleBtn">
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function PublicFooter({ categories }: { categories: PublicCategory[] }) {
  return (
    <>
      <div style={{ width: "100%", overflow: "hidden" }}>
        <img
          src="/assets/images/above-footer/Teal Tech Workflow Collaboration.png"
          alt="ShriDev Freelance Collaboration"
          style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
        />
      </div>
      <footer className="footerArea">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="footerContentWrapper">
                <div className="footerContents">
                  <h4>
                    Our Services <img src="/assets/images/arrowdown.svg" alt="arrowdown" />
                  </h4>
                  <ul className="footerNav">
                    {categories.length > 0 ? (
                      categories.map((cat) => (
                        <li key={cat.id}>
                          <a href={`/offering/${cat.slug}`}>{cat.name}</a>
                        </li>
                      ))
                    ) : (
                      <li>
                        <a href="/offering">View All Services</a>
                      </li>
                    )}
                  </ul>
                </div>

                <div className="footerContents">
                  <h4>
                    Know Us <img src="/assets/images/arrowdown.svg" alt="arrowdown" />
                  </h4>
                  <ul className="footerNav">
                    <li><a href="/our-projects">Our Projects</a></li>
                    <li><a href="/build-with-us">Build with Us</a></li>
                    <li><a href="/about-us">About Us</a></li>
                    <li><a href="/certificate-verification">Verify Certificate</a></li>
                    <li><a href="/contact-us">Contact Us</a></li>
                  </ul>
                </div>

                <div className="footerContents">
                  <h4>Socials</h4>
                  <ul className="socialNav">
                    <li>
                      <a
                        href="https://www.instagram.com/shridev_freelance?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw=="
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram @shridev_freelance"
                      >
                        <i className="bi bi-instagram"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://wa.me/917045332855?text=Hi%20ShriDev%20Freelance%2C%20I%20would%20like%20to%20discuss%20a%20project."
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                      >
                        <i className="bi bi-whatsapp"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-md-12">
              <div className="copyRightText">
                <p>© 2026 ShriDev Freelance. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default function OfferingClient() {
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/public/services", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.categories || []);
      })
      .catch((err) => console.error("Failed to load services:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div id="page">
      <div id="pageLoader">
        <div id="lottieLoader"></div>
      </div>

      <PublicHeader />

      <main className="site-main" id="smooth-wrapper">
        <div id="smooth-content" style={{ background: "linear-gradient(180deg,#0c181c 0%,#0f2228 50%,#0b1418 100%)", color: "#fff" }}>
          <section className="key_sec" style={{ padding: "140px 20px 60px", position: "relative", overflow: "hidden" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "url('/assets/images/offering-bg/Cinematic Neon Moonlit Tech Garden.png') center/cover no-repeat",
                opacity: 0.22,
                pointerEvents: "none",
              }}
            />
            <div className="container text-center" style={{ position: "relative", zIndex: 2, maxWidth: "960px" }}>
              <span style={{ display: "inline-block", fontSize: "12px", letterSpacing: "0.28em", textTransform: "uppercase", color: "#48b8c0", marginBottom: "12px" }}>
                ShriDev Freelance &bull; Our Services
              </span>
              <h1 style={{ color: "#ffffff", fontSize: "clamp(36px,5vw,68px)", fontWeight: 400, marginBottom: "18px" }}>
                Transparent Packages &amp; <span style={{ color: "#48b8c0", fontStyle: "italic" }}>Custom Engineering</span>
              </h1>
              <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.82)", maxWidth: "720px", margin: "0 auto" }}>
                Explore our service categories and packages — engineered with clean UX, modern UI, and performance-first architecture.
              </p>

              {/* Category quick-nav pills */}
              {categories.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginTop: "28px" }}>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/offering/${cat.slug}`}
                      style={{
                        padding: "9px 18px",
                        borderRadius: "999px",
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(72,184,192,0.35)",
                        color: "#ffffff",
                        fontSize: "13px",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>

          {loading ? (
            <section style={{ padding: "80px 20px", background: "#f4fbf9", color: "#1E2436", textAlign: "center" }}>
              <p style={{ fontSize: "16px", color: "#475569" }}>Loading services &amp; packages...</p>
            </section>
          ) : categories.length === 0 ? (
            <section style={{ padding: "80px 20px", background: "#f4fbf9", color: "#1E2436", textAlign: "center" }}>
              <p style={{ fontSize: "16px", color: "#475569" }}>No service categories configured yet.</p>
            </section>
          ) : (
            categories.map((cat, idx) => {
              const isDark = idx % 2 === 1;
              const numLabel = String(idx + 1).padStart(2, "0");

              return (
                <section
                  key={cat.id}
                  id={cat.slug}
                  style={{
                    padding: "75px 20px",
                    background: isDark ? "#0b1218" : "#f4fbf9",
                    color: isDark ? "#fff" : "#1E2436",
                  }}
                >
                  <div className="container" style={{ maxWidth: "1140px" }}>
                    <div className="text-center mb-5">
                      <span
                        style={{
                          fontSize: "12px",
                          letterSpacing: "0.22em",
                          textTransform: "uppercase",
                          color: isDark ? "#48b8c0" : "#2A757B",
                          fontWeight: 600,
                        }}
                      >
                        {numLabel} &bull; {cat.name}
                      </span>
                      <h2
                        style={{
                          fontSize: "clamp(28px,3.6vw,44px)",
                          color: isDark ? "#fff" : "#1E2436",
                          marginTop: "8px",
                        }}
                      >
                        {cat.name}
                      </h2>
                      {cat.description && (
                        <p
                          style={{
                            maxWidth: "680px",
                            margin: "10px auto 0",
                            fontSize: "15px",
                            color: isDark ? "rgba(255,255,255,0.78)" : "#475569",
                          }}
                        >
                          {cat.description}
                        </p>
                      )}
                    </div>

                    {/* Direct packages inside this category */}
                    {cat.packages.length > 0 && (
                      <div className="row g-4 align-items-stretch">
                        {cat.packages.map((pkg) => (
                          <PackageCard
                            key={pkg.id}
                            pkg={pkg}
                            categoryName={cat.name}
                            darkSection={isDark}
                          />
                        ))}
                      </div>
                    )}

                    {/* Sub-categories inside this category */}
                    {cat.subcategories.map((sub) => (
                      <div key={sub.id} style={{ marginTop: cat.packages.length > 0 ? "56px" : "20px" }}>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "12px",
                            marginBottom: "24px",
                            paddingBottom: "12px",
                            borderBottom: isDark ? "1px solid rgba(255,255,255,0.12)" : "1px solid #d5e5e2",
                          }}
                        >
                          <div>
                            <h3
                              style={{
                                fontSize: "24px",
                                color: isDark ? "#48b8c0" : "#2A757B",
                                margin: 0,
                              }}
                            >
                              {sub.name}
                            </h3>
                            {sub.description && (
                              <p
                                style={{
                                  fontSize: "14px",
                                  color: isDark ? "rgba(255,255,255,0.72)" : "#475569",
                                  margin: "4px 0 0",
                                }}
                              >
                                {sub.description}
                              </p>
                            )}
                          </div>
                          <Link
                            href={`/offering/${sub.slug}`}
                            style={{
                              fontSize: "13px",
                              fontWeight: 600,
                              color: isDark ? "#48b8c0" : "#2A757B",
                              textDecoration: "none",
                            }}
                          >
                            View {sub.name} &rarr;
                          </Link>
                        </div>

                        {sub.packages.length > 0 ? (
                          <div className="row g-4 align-items-stretch">
                            {sub.packages.map((pkg) => (
                              <PackageCard
                                key={pkg.id}
                                pkg={pkg}
                                categoryName={sub.name}
                                parentName={cat.name}
                                darkSection={isDark}
                              />
                            ))}
                          </div>
                        ) : (
                          <div
                            style={{
                              padding: "24px",
                              borderRadius: "16px",
                              background: isDark ? "rgba(255,255,255,0.04)" : "#fff",
                              border: isDark ? "1px solid rgba(72,184,192,0.2)" : "1px solid #e2ecea",
                              display: "flex",
                              flexWrap: "wrap",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: "12px",
                            }}
                          >
                            <span style={{ fontSize: "14px", color: isDark ? "#cbd5e1" : "#475569" }}>
                              Custom tailored {sub.name} solutions based on your requirements.
                            </span>
                            <Link
                              href={`/service-enquiry?service=${encodeURIComponent(sub.name)}&parent=${encodeURIComponent(cat.name)}`}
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

                    {/* Fallback if category has neither packages nor subcategories */}
                    {cat.packages.length === 0 && cat.subcategories.length === 0 && (
                      <div
                        style={{
                          padding: "32px",
                          borderRadius: "18px",
                          background: isDark ? "rgba(255,255,255,0.05)" : "#fff",
                          border: isDark ? "1px solid rgba(72,184,192,0.25)" : "1px solid #e2ecea",
                          textAlign: "center",
                        }}
                      >
                        <p style={{ fontSize: "15px", color: isDark ? "#cbd5e1" : "#475569", marginBottom: "18px" }}>
                          Tailored solutions &amp; custom pricing based on your project requirements.
                        </p>
                        <Link
                          href={`/service-enquiry?service=${encodeURIComponent(cat.name)}`}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            background: "#2A757B",
                            color: "#fff",
                            padding: "12px 26px",
                            borderRadius: "999px",
                            fontWeight: 600,
                            textDecoration: "none",
                          }}
                        >
                          <span>Enquire Now</span>
                          <i className="bi bi-arrow-right"></i>
                        </Link>
                      </div>
                    )}
                  </div>
                </section>
              );
            })
          )}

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
