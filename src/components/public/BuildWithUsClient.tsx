"use client";

import React, { useEffect, useRef } from "react";

/**
 * Replace each placeholder URL below with the separate Google Form link for that role.
 */
const ROLE_FORM_LINKS = {
  contentCreator:
    "https://docs.google.com/forms/d/e/1FAIpQLSccwh7XDLXbzIWmIGr32kjB7N6NEvQPFquOteBrN545pf3-lg/viewform?usp=dialog",
  videoEditor:
    "https://docs.google.com/forms/d/e/1FAIpQLSePufTUTMfIVIQwU1BQh1HP8GId2fsbGzrAzPXKPEHmb7mfPQ/viewform?usp=dialog",
  fieldVideographer:
    "https://docs.google.com/forms/d/e/1FAIpQLSed9X8z9brkCtgngR9S9Gu7uAvKB0mG0KLTQTsoaV5QVFr_4g/viewform?usp=dialog",
  salesBD:
    "https://docs.google.com/forms/d/e/1FAIpQLSfyOnb9MYUfRdilV6QvcMVxGNHjClt_4PWar9QvP4AiKNrSlA/viewform?usp=dialog",
};

interface RoleItem {
  number: string;
  title: string;
  description: string;
  scheduleNote: string;
  applyUrl: string;
  icon: string;
  image: string;
}

const FLEXIBLE_SCHEDULE_NOTE =
  "Not Full time, flexible work schedule, work only 3-4 hours for 2-3 days in a week only.";

const ROLES: RoleItem[] = [
  {
    number: "01",
    title: "Content Creator",
    description:
      "Create engaging content, captions, scripts and creative ideas for brands.",
    scheduleNote: FLEXIBLE_SCHEDULE_NOTE,
    applyUrl: ROLE_FORM_LINKS.contentCreator,
    icon: "bi-pen-fill",
    image: "/assets/images/build-with-us/content-creator.jpg",
  },
  {
    number: "02",
    title: "Video Editor",
    description:
      "Transform raw footage into engaging reels, promotional videos and social media content.",
    scheduleNote: FLEXIBLE_SCHEDULE_NOTE,
    applyUrl: ROLE_FORM_LINKS.videoEditor,
    icon: "bi-film",
    image: "/assets/images/build-with-us/video-editor.jpg",
  },
  {
    number: "03",
    title: "Field Content Creator / Videographer",
    description:
      "Visit client locations, capture business shoots, products, services and promotional footage.",
    scheduleNote: FLEXIBLE_SCHEDULE_NOTE,
    applyUrl: ROLE_FORM_LINKS.fieldVideographer,
    icon: "bi-camera-video-fill",
    image: "/assets/images/build-with-us/videographer.jpg",
  },
  {
    number: "04",
    title: "Sales & Business Development",
    description:
      "Connect with potential clients, generate leads and help businesses discover our services.",
    scheduleNote: FLEXIBLE_SCHEDULE_NOTE,
    applyUrl: ROLE_FORM_LINKS.salesBD,
    icon: "bi-graph-up-arrow",
    image: "/assets/images/build-with-us/sales-bd.jpg",
  },
];

export default function BuildWithUsClient() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const w = window as unknown as {
        gsap?: {
          registerPlugin: (...args: unknown[]) => void;
          fromTo: (el: Element | NodeListOf<Element>, from: object, to: object) => void;
        };
        ScrollTrigger?: unknown;
      };

      if (!w.gsap || !w.ScrollTrigger) return;
      clearInterval(timer);

      const gsap = w.gsap;
      gsap.registerPlugin(w.ScrollTrigger);

      const heroImg = pageRef.current?.querySelector(".build-hero-img");
      if (heroImg) {
        gsap.fromTo(
          heroImg,
          { scale: 1.06, opacity: 0.85 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
          }
        );
      }

      const introEl = pageRef.current?.querySelector(".build-intro-anim");
      if (introEl) {
        gsap.fromTo(
          introEl,
          { y: 40, opacity: 0, filter: "blur(6px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: introEl,
              start: "top 85%",
            },
          }
        );
      }

      const cards = pageRef.current?.querySelectorAll(".build-role-card") || [];
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            delay: (idx % 2) * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
            },
          }
        );
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  return (
    <div id="page" ref={pageRef}>
      <div id="pageLoader">
        <div id="lottieLoader"></div>
      </div>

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
                          <li className="menu-item nested-service-item">
                            <a href="/service-enquiry?service=Website%20Development">
                              <span>Website Development</span>
                              <i className="bi bi-chevron-right nested-arrow"></i>
                            </a>
                            <div className="nested-service-submenu">
                              <a href="/service-enquiry?service=E-commerce%20Solutions&parent=Website%20Development"><span>E-commerce Solutions</span></a>
                              <a href="/service-enquiry?service=Custom%20Software%20Development&parent=Website%20Development"><span>Custom Software Development</span></a>
                            </div>
                          </li>
                          <li className="menu-item nested-service-item">
                            <a href="/service-enquiry?service=App%20Development">
                              <span>App Development</span>
                              <i className="bi bi-chevron-right nested-arrow"></i>
                            </a>
                            <div className="nested-service-submenu">
                              <a href="/service-enquiry?service=E-commerce%20Solutions&parent=App%20Development"><span>E-commerce Solutions</span></a>
                              <a href="/service-enquiry?service=Custom%20Software%20Development&parent=App%20Development"><span>Custom Software Development</span></a>
                            </div>
                          </li>
                          <li className="menu-item">
                            <a href="/service-enquiry?service=Digital%20Marketing%20(Coming%20Soon)"><span>Digital Marketing (Coming Soon)</span></a>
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

      <main className="site-main" id="smooth-wrapper">
        <div id="smooth-content">
          {/* Hero Section — ONLY the provided image, NO text or button above/over it */}
          <section
            style={{
              width: "100%",
              paddingTop: "68px",
              background: "#eef8f7",
              overflow: "hidden",
              lineHeight: 0,
            }}
          >
            <img
              src="/assets/images/build-with-us-hero.jpg"
              alt="Build with Us - ShriDev Freelance"
              className="build-hero-img"
              style={{
                width: "100%",
                height: "auto",
                maxHeight: "calc(100vh - 68px)",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
            />
          </section>

          {/* Intro Copy Section */}
          <section
            style={{
              background: "#ffffff",
              padding: "76px 20px 44px",
              textAlign: "center",
            }}
          >
            <div className="container build-intro-anim" style={{ maxWidth: "840px" }}>
              <h1
                style={{
                  fontFamily: "var(--spectral), serif",
                  fontSize: "clamp(34px, 5vw, 62px)",
                  fontWeight: 500,
                  lineHeight: 1.12,
                  color: "#1E2436",
                  marginBottom: "22px",
                }}
              >
                Build Something <span style={{ color: "#2A757B", fontStyle: "italic" }}>Great With Us.</span>
              </h1>
              <p
                style={{
                  fontFamily: "var(--montserrat), sans-serif",
                  fontSize: "clamp(15px, 1.5vw, 18px)",
                  lineHeight: 1.75,
                  color: "#334155",
                  marginBottom: "14px",
                }}
              >
                We&apos;re building a creative team of passionate individuals who love creating, innovating and helping businesses grow.
              </p>
              <p
                style={{
                  fontFamily: "var(--montserrat), sans-serif",
                  fontSize: "clamp(15px, 1.4vw, 17px)",
                  lineHeight: 1.75,
                  color: "#475569",
                  marginBottom: 0,
                }}
              >
                At ShriDev Freelance, we believe great work comes from great people. Join us and be a part of our growing journey.
              </p>
            </div>
          </section>

          {/* Open Roles Section */}
          <section
            id="open-roles"
            style={{
              background: "linear-gradient(180deg, #ffffff 0%, #f0f9f8 50%, #e4f3f2 100%)",
              padding: "30px 16px 88px",
            }}
          >
            <div className="container" style={{ maxWidth: "1120px" }}>
              <div className="row g-4 align-items-stretch">
                {ROLES.map((role) => (
                  <div key={role.number} className="col-md-6">
                    <article
                      className="build-role-card"
                      style={{
                        background: "#ffffff",
                        borderRadius: "22px",
                        padding: "34px 28px",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        border: "1px solid rgba(42, 117, 123, 0.22)",
                        boxShadow: "0 18px 44px rgba(30, 36, 54, 0.08)",
                        transition: "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
                      }}
                    >
                      <div
                        style={{
                          marginBottom: "20px",
                          borderRadius: "14px",
                          overflow: "hidden",
                          border: "1px solid rgba(42, 117, 123, 0.14)",
                          background: "#f8fbfb",
                        }}
                      >
                        <img
                          src={role.image}
                          alt={role.title}
                          style={{
                            width: "100%",
                            height: "auto",
                            display: "block",
                          }}
                        />
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: "18px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--spectral), serif",
                            fontSize: "14px",
                            fontWeight: 700,
                            letterSpacing: "0.18em",
                            color: "#2A757B",
                            background: "#e6f4f3",
                            padding: "6px 14px",
                            borderRadius: "999px",
                          }}
                        >
                          {role.number}.
                        </span>
                        <span
                          style={{
                            width: "44px",
                            height: "44px",
                            borderRadius: "12px",
                            background: "linear-gradient(135deg, #1E2436 0%, #2A757B 100%)",
                            color: "#ffffff",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "18px",
                          }}
                        >
                          <i className={`bi ${role.icon}`}></i>
                        </span>
                      </div>

                      <h2
                        style={{
                          fontFamily: "var(--spectral), serif",
                          fontSize: "clamp(24px, 2.4vw, 30px)",
                          fontWeight: 600,
                          color: "#1E2436",
                          marginBottom: "12px",
                          lineHeight: 1.2,
                        }}
                      >
                        {role.number}. {role.title}
                      </h2>

                      <p
                        style={{
                          fontFamily: "var(--montserrat), sans-serif",
                          fontSize: "15px",
                          lineHeight: 1.7,
                          color: "#475569",
                          marginBottom: "18px",
                        }}
                      >
                        {role.description}
                      </p>

                      <div
                        style={{
                          background: "#f2faf9",
                          borderLeft: "3px solid #2A757B",
                          borderRadius: "8px",
                          padding: "12px 14px",
                          fontSize: "13px",
                          lineHeight: 1.55,
                          color: "#1E2436",
                          fontWeight: 500,
                          marginBottom: "24px",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                        }}
                      >
                        <i
                          className="bi bi-clock-history"
                          style={{ color: "#2A757B", fontSize: "16px", marginTop: "1px", flexShrink: 0 }}
                        ></i>
                        <span>{role.scheduleNote}</span>
                      </div>

                      <a
                        href={role.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="build-apply-btn"
                        style={{
                          marginTop: "auto",
                          background: "#2A757B",
                          color: "#ffffff",
                          padding: "13px 26px",
                          borderRadius: "999px",
                          fontSize: "14px",
                          fontWeight: 600,
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "8px",
                          alignSelf: "flex-start",
                          transition: "background 0.25s ease, transform 0.25s ease",
                        }}
                      >
                        <span>Apply Now</span>
                        <i className="bi bi-arrow-up-right"></i>
                      </a>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </section>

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
                        <li><a href="/service-enquiry?service=Website%20Development">Website Development</a></li>
                        <li><a href="/service-enquiry?service=App%20Development">App Development</a></li>
                        <li><a href="/service-enquiry?service=E-commerce%20Solutions">E-commerce Solutions</a></li>
                        <li><a href="/service-enquiry?service=Custom%20Software%20Development">Custom Software Development</a></li>
                        <li><a href="/service-enquiry?service=Digital%20Marketing%20(Coming%20Soon)">Digital Marketing (Coming Soon)</a></li>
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
