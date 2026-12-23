"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

const SERVICE_OPTIONS = [
  "Website Development",
  "App Development",
  "E-commerce Solutions",
  "Custom Software Development",
  "Digital Marketing (Coming Soon)",
];

const PACKAGES_BY_SERVICE: Record<string, string[]> = {
  "Website Development": [
    "Starter (₹9,000)",
    "Professional (₹35,000)",
    "E-Commerce (₹60,000+)",
    "Custom Requirement",
  ],
  "App Development": [
    "MVP Starter (₹45,000)",
    "Cross Platform (₹85,000)",
    "Enterprise Level (₹1,50,000+)",
    "Custom Requirement",
  ],
  "E-commerce Solutions": [
    "E-Commerce Website (₹60,000+)",
    "E-Commerce Mobile App",
    "Website + App Store Bundle",
    "Custom Requirement",
  ],
  "Custom Software Development": [
    "Business Dashboard / Admin Panel",
    "Booking & Billing System",
    "CRM / ERP Portal",
    "Custom Quote (Based on Requirements)",
  ],
  "Digital Marketing (Coming Soon)": [
    "Join Early Access Waitlist",
    "Social Media & Reels Management",
    "SEO & Lead Generation",
  ],
};

function normalizeService(raw: string | null): string {
  if (!raw) return "Website Development";
  const lower = raw.trim().toLowerCase();
  const exact = SERVICE_OPTIONS.find((opt) => opt.toLowerCase() === lower);
  if (exact) return exact;
  if (lower.includes("e-commerce") || lower.includes("ecommerce")) {
    return "E-commerce Solutions";
  }
  if (lower.includes("custom software") || lower.includes("software")) {
    return "Custom Software Development";
  }
  if (lower.includes("digital marketing") || lower.includes("marketing")) {
    return "Digital Marketing (Coming Soon)";
  }
  if (lower.includes("app")) {
    return "App Development";
  }
  return "Website Development";
}

function normalizeParent(raw: string | null): string {
  if (!raw) return "";
  const lower = raw.trim().toLowerCase();
  if (lower.includes("app")) return "App Development";
  if (lower.includes("web")) return "Website Development";
  return "";
}

export default function ServiceEnquiryClient() {
  const searchParams = useSearchParams();
  const pageRef = useRef<HTMLDivElement>(null);

  const [serviceOptions, setServiceOptions] = useState<string[]>(SERVICE_OPTIONS);
  const [packagesMap, setPackagesMap] = useState<Record<string, string[]>>(PACKAGES_BY_SERVICE);
  const [service, setService] = useState("Website Development");
  const [parentService, setParentService] = useState("");
  const [plan, setPlan] = useState("Starter (₹9,000)");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [statusMsg, setStatusMsg] = useState<{ type: "error" | "ok"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/public/services", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        const cats = Array.isArray(data?.categories) ? data.categories : [];
        if (cats.length === 0) return;
        const nextOptions: string[] = [];
        const nextMap: Record<string, string[]> = {};

        for (const cat of cats) {
          nextOptions.push(cat.name);
          const catPkgs = Array.isArray(cat.packages)
            ? cat.packages.map((p: { name: string; price: string }) => `${p.name} (₹${p.price})`)
            : [];
          nextMap[cat.name] = catPkgs.length > 0 ? [...catPkgs, "Custom Requirement"] : ["Custom Requirement"];

          const subs = Array.isArray(cat.subcategories) ? cat.subcategories : [];
          for (const sub of subs) {
            nextOptions.push(sub.name);
            const subPkgs = Array.isArray(sub.packages)
              ? sub.packages.map((p: { name: string; price: string }) => `${p.name} (₹${p.price})`)
              : [];
            nextMap[sub.name] = subPkgs.length > 0 ? [...subPkgs, "Custom Requirement"] : ["Custom Requirement"];
          }
        }

        if (nextOptions.length > 0) {
          setServiceOptions(nextOptions);
          setPackagesMap(nextMap);
        }
      })
      .catch(() => {});
  }, []);

  // Sync auto-selected options whenever URL query parameters change
  useEffect(() => {
    const rawService = searchParams.get("service");
    const matchedService = rawService
      ? serviceOptions.find((o) => o.toLowerCase() === rawService.trim().toLowerCase()) || rawService.trim()
      : normalizeService(rawService);
    const paramParent = normalizeParent(searchParams.get("parent")) || searchParams.get("parent") || "";
    const paramPlan = searchParams.get("plan");

    setService(matchedService);
    setParentService(paramParent);

    const availablePlans = packagesMap[matchedService] || PACKAGES_BY_SERVICE[matchedService] || ["Custom Requirement"];
    if (paramPlan) {
      const matched = availablePlans.find((p) =>
        p.toLowerCase().includes(paramPlan.trim().toLowerCase())
      );
      setPlan(matched || paramPlan);
    } else {
      setPlan(availablePlans[0]);
    }
  }, [searchParams, serviceOptions, packagesMap]);

  // GSAP entrance animations matching other pages
  useEffect(() => {
    const timer = setInterval(() => {
      const w = window as unknown as {
        gsap?: {
          registerPlugin: (...args: unknown[]) => void;
          fromTo: (el: Element, from: object, to: object) => void;
        };
        ScrollTrigger?: unknown;
      };
      if (!w.gsap || !w.ScrollTrigger) return;
      clearInterval(timer);

      const gsap = w.gsap;
      gsap.registerPlugin(w.ScrollTrigger);

      const card = pageRef.current?.querySelector(".service-enquiry-card");
      if (card) {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" }
        );
      }
    }, 150);

    return () => clearInterval(timer);
  }, []);

  const handleServiceChange = (nextService: string) => {
    setService(nextService);
    const availablePlans = packagesMap[nextService] || PACKAGES_BY_SERVICE[nextService] || ["Custom Requirement"];
    setPlan(availablePlans[0]);
    if (
      nextService !== "E-commerce Solutions" &&
      nextService !== "Custom Software Development"
    ) {
      setParentService("");
    }
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setStatusMsg({
        type: "error",
        text: "Please enter your name, phone number, and email address.",
      });
      return;
    }

    setSubmitting(true);
    setStatusMsg(null);

    try {
      const planType = parentService ? `${parentService} - ${service}` : service;
      const response = await fetch("/api/plan-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          planType,
          planName: plan,
          subject: `Project / Service Enquiry: ${service} (${plan})`,
          message:
            message.trim() ||
            `Enquiry submitted for ${service} - ${plan}${parentService ? ` (Category: ${parentService})` : ""}.`,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStatusMsg({
          type: "error",
          text: data.error || "Failed to submit enquiry. Please try again.",
        });
        return;
      }

      setStatusMsg({
        type: "ok",
        text: `Thank you, ${name.trim()}! Your ${service} enquiry has been sent to our team.`,
      });
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setStatusMsg({
        type: "error",
        text: "Network error while submitting your enquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const showParentField =
    service === "E-commerce Solutions" || service === "Custom Software Development";
  const currentPlans = packagesMap[service] || PACKAGES_BY_SERVICE[service] || ["Custom Requirement"];
  const allPlans = currentPlans.includes(plan) ? currentPlans : [plan, ...currentPlans];
  const allServiceOptions = serviceOptions.includes(service) ? serviceOptions : [service, ...serviceOptions];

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
          <section
            className="service-enquiry-section"
            style={{
              background: "linear-gradient(155deg, #eef6f5 0%, #d9ecea 100%)",
              padding: "130px 16px 86px",
              minHeight: "88vh",
            }}
          >
            <div className="container" style={{ maxWidth: "1020px" }}>
              <div
                className="service-enquiry-card"
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 24px 60px rgba(30, 36, 54, 0.14)",
                  background: "#ffffff",
                  border: "1px solid rgba(42, 117, 123, 0.22)",
                }}
              >
                <div className="row g-0">
                  {/* Left Summary Panel */}
                  <div
                    className="col-lg-5"
                    style={{
                      background: "linear-gradient(160deg, #1E2436 0%, #2A757B 100%)",
                      color: "#ffffff",
                      padding: "42px 34px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: "inline-block",
                          fontSize: "11px",
                          letterSpacing: "0.24em",
                          textTransform: "uppercase",
                          color: "#a7f3d0",
                          marginBottom: "12px",
                          fontWeight: 600,
                        }}
                      >
                        ShriDev Freelance &bull; Service Enquiry
                      </span>
                      <h1
                        style={{
                          fontFamily: "var(--spectral), serif",
                          fontSize: "clamp(28px, 3vw, 38px)",
                          color: "#ffffff",
                          fontWeight: 600,
                          lineHeight: 1.18,
                          marginBottom: "16px",
                        }}
                      >
                        Start Your {service.replace(" (Coming Soon)", "")} Project
                      </h1>
                      <p
                        style={{
                          fontSize: "14px",
                          lineHeight: 1.7,
                          color: "rgba(255, 255, 255, 0.86)",
                          marginBottom: "24px",
                        }}
                      >
                        Your selected service and options are pre-filled. Share a few details and submit to continue directly on WhatsApp.
                      </p>

                      <div
                        style={{
                          background: "rgba(255, 255, 255, 0.1)",
                          border: "1px solid rgba(167, 243, 208, 0.3)",
                          borderRadius: "14px",
                          padding: "16px 18px",
                          display: "grid",
                          gap: "10px",
                          fontSize: "13px",
                        }}
                      >
                        <div>
                          <span style={{ color: "#a7f3d0", fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", display: "block" }}>
                            Selected Service
                          </span>
                          <strong style={{ fontSize: "15px", color: "#fff" }}>{service}</strong>
                        </div>
                        {parentService && (
                          <div>
                            <span style={{ color: "#a7f3d0", fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", display: "block" }}>
                              Category
                            </span>
                            <strong style={{ fontSize: "14px", color: "#fff" }}>{parentService}</strong>
                          </div>
                        )}
                        <div>
                          <span style={{ color: "#a7f3d0", fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", display: "block" }}>
                            Package / Option
                          </span>
                          <strong style={{ fontSize: "14px", color: "#fff" }}>{plan}</strong>
                        </div>
                      </div>
                    </div>

                    <div style={{ marginTop: "28px", display: "grid", gap: "10px", fontSize: "13px" }}>
                      <a
                        href="tel:+917045332855"
                        style={{
                          color: "#ffffff",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <i className="bi bi-telephone-fill"></i>
                        <span>+91 7045332855</span>
                      </a>
                      <a
                        href="mailto:info@shridevfreelance.online"
                        style={{
                          color: "#ffffff",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <i className="bi bi-envelope-fill"></i>
                        <span>info@shridevfreelance.online</span>
                      </a>
                      <a
                        href="mailto:support@shridevfreelance.online"
                        style={{
                          color: "#ffffff",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <i className="bi bi-envelope-fill"></i>
                        <span>support@shridevfreelance.online</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Form Panel */}
                  <div className="col-lg-7" style={{ padding: "40px 34px", background: "#ffffff" }}>
                    <form onSubmit={handleSubmit}>
                      <div className="sc-group-label" style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.18em", color: "#2A757B", textTransform: "uppercase", marginBottom: "12px" }}>
                        SERVICE SELECTION
                      </div>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "18px" }}>
                        {SERVICE_OPTIONS.map((opt) => {
                          const active = service === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleServiceChange(opt)}
                              style={{
                                padding: "8px 14px",
                                borderRadius: "999px",
                                fontSize: "12px",
                                fontWeight: 600,
                                border: active ? "1.5px solid #2A757B" : "1.5px solid #cbd5e1",
                                background: active ? "#2A757B" : "#f8fbfb",
                                color: active ? "#ffffff" : "#1E2436",
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {service === "Digital Marketing (Coming Soon)" && (
                        <div
                          style={{
                            background: "#e8f6f5",
                            border: "1px solid rgba(42, 117, 123, 0.35)",
                            borderRadius: "10px",
                            padding: "10px 14px",
                            fontSize: "13px",
                            color: "#1E2436",
                            marginBottom: "16px",
                          }}
                        >
                          <i className="bi bi-stars" style={{ color: "#2A757B", marginRight: "6px" }}></i>
                          Digital Marketing is launching soon — submit this form to join our priority waitlist on WhatsApp.
                        </div>
                      )}

                      <div className="row g-3 mb-4">
                        <div className="col-12">
                          <label style={{ fontSize: "12px", fontWeight: 600, color: "#1E2436", marginBottom: "6px", display: "block" }}>
                            Selected Service
                          </label>
                          <select
                            className="form-select sc-input"
                            value={service}
                            onChange={(e) => handleServiceChange(e.target.value)}
                          >
                            {allServiceOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        {showParentField && (
                          <div className="col-md-6">
                            <label style={{ fontSize: "12px", fontWeight: 600, color: "#1E2436", marginBottom: "6px", display: "block" }}>
                              Platform Type
                            </label>
                            <select
                              className="form-select sc-input"
                              value={parentService}
                              onChange={(e) => setParentService(e.target.value)}
                            >
                              <option value="">Both / Not Sure</option>
                              <option value="Website Development">Website Development</option>
                              <option value="App Development">App Development</option>
                            </select>
                          </div>
                        )}

                        <div className={showParentField ? "col-md-6" : "col-12"}>
                          <label style={{ fontSize: "12px", fontWeight: 600, color: "#1E2436", marginBottom: "6px", display: "block" }}>
                            Package / Option
                          </label>
                          <select
                            className="form-select sc-input"
                            value={plan}
                            onChange={(e) => setPlan(e.target.value)}
                          >
                            {allPlans.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="sc-group-label" style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.18em", color: "#2A757B", textTransform: "uppercase", marginBottom: "12px" }}>
                        YOUR DETAILS
                      </div>

                      <div className="row g-3 mb-4">
                        <div className="col-12">
                          <input
                            type="text"
                            className="form-control sc-input"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                          />
                        </div>
                        <div className="col-md-6">
                          <input
                            type="tel"
                            className="form-control sc-input"
                            placeholder="Phone No"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                          />
                        </div>
                        <div className="col-md-6">
                          <input
                            type="email"
                            className="form-control sc-input"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                        </div>
                        <div className="col-12">
                          <textarea
                            className="form-control sc-input"
                            rows={4}
                            placeholder="Tell us about your project requirements (optional)"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        style={{
                          width: "100%",
                          padding: "14px 24px",
                          borderRadius: "999px",
                          background: "#2A757B",
                          color: "#ffffff",
                          fontSize: "15px",
                          fontWeight: 600,
                          border: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "10px",
                          cursor: submitting ? "wait" : "pointer",
                          opacity: submitting ? 0.75 : 1,
                          transition: "background 0.25s ease, transform 0.2s ease",
                        }}
                      >
                        <i className="bi bi-send-fill" style={{ fontSize: "16px" }}></i>
                        <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                      </button>

                      {statusMsg && (
                        <p
                          style={{
                            marginTop: "14px",
                            fontSize: "14px",
                            fontWeight: 600,
                            color: statusMsg.type === "error" ? "#bc2130" : "#2A757B",
                          }}
                        >
                          {statusMsg.text}
                        </p>
                      )}
                    </form>
                  </div>
                </div>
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
                      <h4>Contact Details</h4>
                      <ul className="footerNav">
                        <li><a href="tel:+917045332855">+91 7045332855</a></li>
                        <li><a href="mailto:info@shridevfreelance.online">info@shridevfreelance.online</a></li>
                        <li><a href="mailto:support@shridevfreelance.online">support@shridevfreelance.online</a></li>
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

      
    </div>
  );
}
