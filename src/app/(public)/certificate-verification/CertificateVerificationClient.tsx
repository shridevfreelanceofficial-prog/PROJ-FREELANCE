"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface CertificateData {
  member_name: string;
  project_name: string;
  start_date: string;
  end_date: string;
  is_valid: boolean;
  issued_at: string;
}

export default function CertificateVerificationClient() {
  const searchParams = useSearchParams();
  const [certificateCode, setCertificateCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CertificateData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const code = searchParams.get("code");
    if (code && !certificateCode) {
      setCertificateCode(code.toUpperCase());
    }
  }, [searchParams, certificateCode]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch("/api/certificates/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ certificate_code: certificateCode }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Verification failed");
        return;
      }

      setResult(data.certificate);
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="page">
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
                          <li className="for-mmenu menu-item menu-item-type-custom menu-item-object-custom">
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
                    <li className="menu-item menu-item-type-post_type menu-item-object-page">
                      <a href="/our-projects"><span>Our Projects</span></a>
                    </li>
                    <li className="menu-item menu-item-type-post_type menu-item-object-page">
                      <a href="/build-with-us"><span>Build with Us</span></a>
                    </li>
                    <li className="menu-item menu-item-type-post_type menu-item-object-page">
                      <a href="/about-us"><span>About Us</span></a>
                    </li>
                    <li className="menu-item menu-item-type-post_type menu-item-object-page">
                      <a href="/certificate-verification"><span>Verify Certificate</span></a>
                    </li>
                    <li className="menu-item menu-item-type-post_type menu-item-object-page mobcontact">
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
            style={{
              minHeight: "calc(100vh - 120px)",
              background: "linear-gradient(180deg, #ffffff 0%, #F5F8F8 100%)",
              padding: "135px 20px 80px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "100%", maxWidth: "740px", margin: "0 auto" }}>
              {/* Heading */}
              <div style={{ textAlign: "center", marginBottom: "38px" }}>
                <div
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "20px",
                    background: "rgba(42, 117, 123, 0.1)",
                    border: "1px solid rgba(42, 117, 123, 0.22)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "18px",
                    color: "#2A757B",
                  }}
                >
                  <i className="bi bi-shield-check" style={{ fontSize: "30px" }}></i>
                </div>
                <span
                  style={{
                    display: "block",
                    fontSize: "12px",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "#2A757B",
                    fontWeight: 700,
                    marginBottom: "10px",
                    fontFamily: "var(--montserrat), sans-serif",
                  }}
                >
                  ShriDev Freelance &bull; Credentials
                </span>
                <h1
                  style={{
                    fontFamily: "var(--spectral), serif",
                    fontSize: "clamp(36px, 5vw, 56px)",
                    fontWeight: 400,
                    lineHeight: 1.1,
                    color: "#1E2436",
                    marginBottom: "14px",
                  }}
                >
                  Certificate Verification
                </h1>
                <p
                  style={{
                    fontFamily: "var(--montserrat), sans-serif",
                    fontSize: "15px",
                    lineHeight: 1.7,
                    color: "#525B70",
                    maxWidth: "520px",
                    margin: "0 auto",
                  }}
                >
                  Verify the authenticity of your ShriDev Freelance project or internship certificate using its unique code.
                </p>
              </div>

              {/* Verification Form Card */}
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "22px",
                  border: "1px solid rgba(42, 117, 123, 0.18)",
                  boxShadow: "0 24px 60px rgba(30, 36, 54, 0.08)",
                  padding: "34px 30px",
                }}
              >
                <form onSubmit={handleVerify}>
                  <div style={{ marginBottom: "22px" }}>
                    <label
                      htmlFor="certificateCodeInput"
                      style={{
                        display: "block",
                        fontFamily: "var(--montserrat), sans-serif",
                        fontSize: "12px",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "#1E2436",
                        marginBottom: "10px",
                      }}
                    >
                      Certificate Code
                    </label>
                    <div style={{ position: "relative" }}>
                      <input
                        id="certificateCodeInput"
                        type="text"
                        value={certificateCode}
                        onChange={(e) => setCertificateCode(e.target.value.toUpperCase())}
                        placeholder="Enter certificate code (e.g., SHR-XXXX-XXXX)"
                        required
                        style={{
                          width: "100%",
                          padding: "16px 56px 16px 20px",
                          fontSize: "16px",
                          fontFamily: "var(--montserrat), sans-serif",
                          fontWeight: 500,
                          letterSpacing: "0.08em",
                          color: "#1E2436",
                          background: "#F5F8F8",
                          border: "1px solid rgba(42, 117, 123, 0.25)",
                          borderRadius: "14px",
                          outline: "none",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          right: "16px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          width: "34px",
                          height: "34px",
                          borderRadius: "10px",
                          background: "rgba(42, 117, 123, 0.12)",
                          color: "#2A757B",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <i className="bi bi-patch-check" style={{ fontSize: "17px" }}></i>
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn BtnPrimary"
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      padding: "16px 28px",
                      fontSize: "14px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      borderRadius: "14px",
                      opacity: loading ? 0.75 : 1,
                      cursor: loading ? "wait" : "pointer",
                    }}
                  >
                    <span>{loading ? "Verifying..." : "Verify Certificate"}</span>
                  </button>
                </form>
              </div>

              {/* Error State */}
              {error && (
                <div
                  style={{
                    marginTop: "24px",
                    background: "#ffffff",
                    borderRadius: "22px",
                    border: "1px solid rgba(220, 38, 38, 0.25)",
                    boxShadow: "0 18px 45px rgba(220, 38, 38, 0.08)",
                    padding: "32px 28px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: "62px",
                      height: "62px",
                      borderRadius: "50%",
                      background: "rgba(220, 38, 38, 0.08)",
                      border: "1px solid rgba(220, 38, 38, 0.2)",
                      color: "#DC2626",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "14px",
                    }}
                  >
                    <i className="bi bi-x-lg" style={{ fontSize: "24px" }}></i>
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--spectral), serif",
                      fontSize: "26px",
                      color: "#DC2626",
                      marginBottom: "8px",
                    }}
                  >
                    Invalid Certificate
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--montserrat), sans-serif",
                      fontSize: "14px",
                      color: "#525B70",
                      margin: 0,
                    }}
                  >
                    {error}
                  </p>
                </div>
              )}

              {/* Success State */}
              {result && (
                <div
                  style={{
                    marginTop: "24px",
                    background: "#ffffff",
                    borderRadius: "22px",
                    border: "1px solid rgba(42, 117, 123, 0.22)",
                    boxShadow: "0 24px 60px rgba(30, 36, 54, 0.1)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      background: "linear-gradient(135deg, #1E2436 0%, #2A757B 100%)",
                      padding: "28px 24px",
                      textAlign: "center",
                      color: "#ffffff",
                    }}
                  >
                    <div
                      style={{
                        width: "58px",
                        height: "58px",
                        borderRadius: "50%",
                        background: "rgba(255, 255, 255, 0.16)",
                        border: "1px solid rgba(255, 255, 255, 0.28)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "12px",
                      }}
                    >
                      <i className="bi bi-check2-circle" style={{ fontSize: "28px" }}></i>
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--spectral), serif",
                        fontSize: "28px",
                        fontWeight: 400,
                        color: "#ffffff",
                        marginBottom: "6px",
                      }}
                    >
                      Verified Certificate
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--montserrat), sans-serif",
                        fontSize: "13px",
                        color: "rgba(255, 255, 255, 0.85)",
                        margin: 0,
                      }}
                    >
                      This certificate is authentic and verified by ShriDev Freelance
                    </p>
                  </div>

                  <div style={{ padding: "28px" }}>
                    <div
                      style={{
                        position: "relative",
                        overflow: "hidden",
                        background: "#F5F8F8",
                        borderRadius: "16px",
                        border: "1px solid rgba(42, 117, 123, 0.16)",
                        padding: "22px 24px",
                      }}
                    >
                      <img
                        src="/assets/images/shridev-logo.png"
                        alt=""
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: "240px",
                          height: "240px",
                          objectFit: "contain",
                          opacity: 0.06,
                          pointerEvents: "none",
                        }}
                      />

                      <div style={{ position: "relative", zIndex: 1 }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "16px",
                            flexWrap: "wrap",
                            padding: "12px 0",
                            borderBottom: "1px solid rgba(42, 117, 123, 0.14)",
                          }}
                        >
                          <span style={{ fontSize: "13px", color: "#525B70", fontWeight: 500 }}>
                            Certificate Holder
                          </span>
                          <span style={{ fontSize: "16px", color: "#1E2436", fontWeight: 700 }}>
                            {result.member_name}
                          </span>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "16px",
                            flexWrap: "wrap",
                            padding: "12px 0",
                            borderBottom: "1px solid rgba(42, 117, 123, 0.14)",
                          }}
                        >
                          <span style={{ fontSize: "13px", color: "#525B70", fontWeight: 500 }}>
                            Project Name
                          </span>
                          <span style={{ fontSize: "16px", color: "#1E2436", fontWeight: 700 }}>
                            {result.project_name}
                          </span>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "16px",
                            flexWrap: "wrap",
                            padding: "12px 0",
                            borderBottom: "1px solid rgba(42, 117, 123, 0.14)",
                          }}
                        >
                          <span style={{ fontSize: "13px", color: "#525B70", fontWeight: 500 }}>
                            Project Duration
                          </span>
                          <span style={{ fontSize: "14px", color: "#1E2436", fontWeight: 600 }}>
                            {result.start_date &&
                              new Date(result.start_date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}{" "}
                            -{" "}
                            {result.end_date &&
                              new Date(result.end_date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                          </span>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "16px",
                            flexWrap: "wrap",
                            padding: "12px 0",
                            borderBottom: "1px solid rgba(42, 117, 123, 0.14)",
                          }}
                        >
                          <span style={{ fontSize: "13px", color: "#525B70", fontWeight: 500 }}>
                            Issued On
                          </span>
                          <span style={{ fontSize: "14px", color: "#1E2436", fontWeight: 600 }}>
                            {new Date(result.issued_at).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </span>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "16px",
                            flexWrap: "wrap",
                            padding: "12px 0 4px",
                          }}
                        >
                          <span style={{ fontSize: "13px", color: "#525B70", fontWeight: 500 }}>
                            Status
                          </span>
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "6px",
                              padding: "6px 16px",
                              borderRadius: "999px",
                              background: "#2A757B",
                              color: "#ffffff",
                              fontSize: "12px",
                              fontWeight: 700,
                              letterSpacing: "0.06em",
                              textTransform: "uppercase",
                            }}
                          >
                            <i className="bi bi-check-lg"></i> Authentic
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={{ marginTop: "22px", textAlign: "center" }}>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "10px",
                          padding: "8px 18px",
                          borderRadius: "999px",
                          background: "#1E2436",
                          color: "#ffffff",
                        }}
                      >
                        <img
                          src="/assets/images/shridev-logo.png"
                          alt="ShriDev Freelance"
                          style={{
                            width: "22px",
                            height: "22px",
                            objectFit: "contain",
                            background: "#ffffff",
                            borderRadius: "50%",
                            padding: "2px",
                          }}
                        />
                        <span style={{ fontSize: "13px", fontWeight: 600 }}>ShriDev Freelance</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ textAlign: "center", marginTop: "28px" }}>
                <Link
                  href="/"
                  style={{
                    fontFamily: "var(--montserrat), sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#2A757B",
                    textDecoration: "none",
                  }}
                >
                  &larr; Back to Home
                </Link>
              </div>
            </div>
          </section>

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
