"use client";

import React, { useEffect, useRef } from "react";

interface ProjectItem {
  number: string;
  title: string;
  tagline?: string;
  image: string;
  client: string;
  timeline: string;
  url: string;
  paragraphs: string[];
}

const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    title: "Devamrut",
    image: "/assets/images/projects/devamrut.jpg",
    client: "Devamrut through navruchi and Digital Nexa",
    timeline: "Dec 2026 - Dec 2026",
    url: "https://www.devamrut.in/",
    paragraphs: [
      "Designed and developed a modern, responsive business website for Devamrut, a brand focused on jaggery products. The website showcases the brand's identity, product offerings, and business information through a clean and user-friendly interface.",
      "The project focuses on creating a strong online presence, presenting products professionally, and making it easier for potential customers and business partners to discover the brand.",
    ],
  },
  {
    number: "02",
    title: "Athecs Tuition",
    image: "/assets/images/projects/athecs.jpg",
    client: "Abhishek Mishra",
    timeline: "Jul 2026 - Aug 2026",
    url: "https://www.athecstuition.in/",
    paragraphs: [
      "ATHECS Tuition is a modern, responsive educational website developed to strengthen the institute's online presence and streamline student admissions. The website showcases the institute's achievements, student results, classroom experiences, extracurricular activities, founder information, and branch details through an intuitive and visually engaging interface.",
      "It includes dedicated pages for admissions, contact, and achievements, enabling parents and students to easily access information and submit enquiries. The platform is designed with a clean user experience, mobile responsiveness, and easy content management, allowing the institute to regularly update results, activities, and other website content while effectively promoting its academic excellence.",
    ],
  },
  {
    number: "03",
    title: "Jain Trading",
    image: "/assets/images/projects/jain-trading.jpg",
    client: "Jain Trading Company",
    timeline: "Apr 2026 - May 2026",
    url: "https://www.jaintrading.in/",
    paragraphs: [
      "Jain Trading Company is a professional herbal trading and sourcing company website focused on showcasing its expertise in supplying raw herbs, super foods, herbal seeds, herbal powders, spices, and oil seeds directly from Neemuch. The website acts as a digital business profile and lead-generation platform, highlighting the company’s product categories, quality assurance, certifications, nationwide supply capability, and industry trust.",
      "The design emphasizes a clean organic theme with export-quality branding, smooth product navigation, inquiry-focused CTAs, mobile responsiveness, and SEO optimization to attract wholesalers, exporters, Ayurvedic companies, and bulk buyers.",
    ],
  },
  {
    number: "04",
    title: "Sri Durgaparameshwari Tourist",
    tagline: "Driven by Experience. Trusted for Every Journey.",
    image: "/assets/images/projects/sri-durga.jpg",
    client: "Gunesh Raju Shetty",
    timeline: "May 2026 - Jun 2026",
    url: "https://sri-durgaparameshwari-tourist.vercel.app/",
    paragraphs: [
      "SRI DURGAPARAMESHWARI TOURIST is a premium transport and tourist travel service website designed to provide safe, reliable, and comfortable travel experiences across Karnataka. Powered by over 20 years of professional driving experience, including international experience in Dubai, the platform showcases the expertise of Gunesh Raju Shetty, a highly experienced driver skilled in operating cars, 7-seater vehicles, buses, tempos, omni vans, and 14-seater vehicles.",
      "The website enables customers to easily book rides for airport transfers, family trips, outstation travel, corporate transportation, driver-on-hire services, and 7-seater group travel. Customers can choose between standard pickup-and-drop rides or special rides where the driver waits at the destination and returns passengers to their original location.",
      "A seamless online booking system allows users to submit travel requirements, receive booking confirmations, and instantly access driver details, vehicle information, and quick communication options through Call, SMS, and WhatsApp integration. Booking requests are automatically stored, emailed via Brevo SMTP, and managed through a secure admin dashboard.",
      "The platform includes a dynamic image gallery managed entirely by the administrator, allowing new travel photos and vehicle images to be uploaded and displayed instantly on the website. A comprehensive admin panel provides booking management, booking confirmations, pricing assignment, earnings tracking, monthly revenue analytics, contact inquiry management, and gallery administration.",
      "Built with a premium luxury design, responsive user experience, multilingual support, SEO optimization, and modern technologies such as Next.js, Neon PostgreSQL, Prisma ORM, Brevo SMTP, and Cloudinary/Supabase storage, the website serves as a complete digital solution for a professional tourist transport business operating throughout Karnataka, including Bangalore, Goa, Murudeshwar, Sirsi, Gokarna, airport transfers, and outstation destinations.",
    ],
  },
  {
    number: "05",
    title: "Genius Educational Academy",
    image: "/assets/images/projects/genius.jpg",
    client: "Jyoti Sandeep Labde",
    timeline: "Mar 2026 - Mar 2026",
    url: "https://geniuseducationalacademy.in/",
    paragraphs: [
      "The Genius Educational Academy platform is a full-stack web system developed to manage and showcase the academy’s activities, results, gallery, and student feedback in a dynamic and organized way. The system consists of two main parts: a public-facing website where students, parents, and visitors can explore the academy’s information and media content, and a secure admin panel where administrators can manage all the website content without modifying code. Both applications are connected to a PostgreSQL database hosted on Neon and support media uploads using Vercel Blob Storage, allowing images and other media files to be stored and served efficiently.",
      "The admin panel provides a secure interface with authentication that allows administrators to log in and manage the website’s dynamic content. A centralized upload API endpoint enables uploading media files to Vercel Blob and returns public URLs that are used across different modules such as activities, gallery, results, quick needs, and student feedback. The Activities Management module allows admins to create, edit, and delete activities and attach media such as uploaded images or YouTube video links. Activities and their media can be reordered using arrow controls, ensuring they appear in the correct sequence on the website.",
      "The Gallery Management system enables administrators to upload images or add YouTube videos to the gallery, delete items, and reorder them to control how they appear to users. Similarly, the Results Management module allows the academy to highlight student achievements by uploading topper or result images, deleting specific images, and reordering them to prioritize important results. Another feature, Quick Needs Management, allows administrators to create promotional or informational highlights that include a tagline, image, or YouTube video. These items also support activation controls and scheduling based on stored dates so they can automatically appear or disappear when required.",
      "The platform also includes a Student Feedback Management module, where administrators can add testimonials from students by entering the student’s name, feedback text, and optionally attaching an image or YouTube video. Feedback items can be reordered and deleted as needed, and this feature is integrated into the admin navigation for both desktop and mobile interfaces. The admin panel is designed to be mobile responsive, with a hamburger menu, side navigation drawer, and improved layout adjustments so administrators can manage content easily from mobile devices.",
      "The public website dynamically fetches all data from the database through API endpoints and displays it across multiple pages. The Gallery page shows images and videos uploaded by administrators, while the Activities page displays academic or extracurricular activities along with their associated media in the defined order. The Results page highlights student achievements by displaying result images uploaded through the admin panel. Additionally, the platform includes a Students Feedback page, where each feedback item is presented with media on the left and the student’s name and testimonial text on the right, creating a structured and visually appealing layout.",
      "The website is optimized for different screen sizes. Even on mobile devices, the feedback layout maintains a left-right structure while adjusting image sizing to maintain visual balance with longer feedback text. For long testimonials, the system improves readability by showing “View More / View Less” toggles on mobile and tablet devices, while the full feedback text is displayed directly on desktop screens. When feedback includes YouTube videos, a custom themed play button overlay is used to enhance the user experience. Clicking the video opens it in a large modal viewer with a close button and outside-click support, providing a clean and immersive viewing experience.",
      "Overall, the Genius Educational Academy platform provides a fully dynamic content management system that allows administrators to easily manage media, activities, and testimonials while ensuring a smooth and engaging experience for website visitors. The system is built using Next.js, React, Tailwind CSS, Next.js API routes, PostgreSQL (Neon), and Vercel Blob Storage, and it is deployed on Vercel, ensuring scalability, performance, and ease of maintenance.",
    ],
  },
];

export default function OurProjectsClient() {
  const pageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const w = window as unknown as {
        gsap?: {
          registerPlugin: (...args: unknown[]) => void;
          fromTo: (el: Element, from: object, to: object) => void;
          to: (el: Element, to: object) => void;
        };
        ScrollTrigger?: unknown;
      };

      if (!w.gsap || !w.ScrollTrigger) return;
      clearInterval(timer);

      const gsap = w.gsap;
      gsap.registerPlugin(w.ScrollTrigger);

      // Video expand & auto-play on scroll
      const videoBox = pageRef.current?.querySelector(".projects-video-frame");
      if (videoBox) {
        gsap.fromTo(
          videoBox,
          { scale: 0.78, borderRadius: "28px", filter: "blur(6px)" },
          {
            scale: 1,
            borderRadius: "0px",
            filter: "blur(0px)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".projects-video-section",
              start: "top 85%",
              end: "top 20%",
              scrub: 1,
              onEnter: () => videoRef.current?.play().catch(() => {}),
            },
          }
        );
      }

      // Each card: zoom in from blurred when entering, zoom out & blur when scrolling to next card
      const cards = pageRef.current?.querySelectorAll(".project-scroll-card") || [];
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { scale: 0.88, opacity: 0.35, filter: "blur(12px)", y: 50 },
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 30%",
              scrub: 1,
            },
          }
        );

        if (index < cards.length - 1) {
          const nextCard = cards[index + 1];
          gsap.to(card, {
            scale: 0.88,
            opacity: 0.35,
            filter: "blur(12px)",
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 80%",
              end: "top 30%",
              scrub: 1,
            },
          });
        }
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
          {/* Full White Hero Section */}
          <section
            style={{
              minHeight: "100vh",
              background: "#ffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "110px 20px 60px",
              position: "relative",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#2A757B",
                fontWeight: 700,
                marginBottom: "16px",
              }}
            >
              ShriDev Freelance &bull; Portfolio
            </span>
            <h1
              style={{
                fontFamily: "var(--spectral), serif",
                fontSize: "clamp(42px, 6vw, 82px)",
                fontWeight: 400,
                lineHeight: 1.08,
                color: "#1E2436",
                marginBottom: "20px",
              }}
            >
              Our Completed <span style={{ color: "#2A757B", fontStyle: "italic" }}>Projects</span>
            </h1>
            <p
              style={{
                maxWidth: "620px",
                fontSize: "16px",
                lineHeight: 1.7,
                color: "#475569",
                marginBottom: "34px",
              }}
            >
              Scroll down to explore our full-stack web platforms, e-commerce ecosystems, and custom digital builds.
            </p>
            <a
              href="#projects-video"
              style={{
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                fontSize: "11px",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#2A757B",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              <span>Scroll Down</span>
              <i className="bi bi-arrow-down" style={{ fontSize: "18px" }}></i>
            </a>
          </section>

          {/* Full-Width Satellite Video Section */}
          <section
            id="projects-video"
            className="projects-video-section"
            style={{
              background: "#0d161a",
              padding: "0",
              width: "100%",
              overflow: "hidden",
            }}
          >
            <div
              className="projects-video-frame"
              style={{
                width: "100%",
                height: "88vh",
                minHeight: "420px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              >
                <source
                  src="/assets/images/our-work-video/across-india-1920x1080-30fps-classic-satellite-Ek6i6I7.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
          </section>

          {/* Completed Project Cards with Scroll Zoom + Blur Transitions */}
          <section
            style={{
              background: "linear-gradient(180deg, #0d161a 0%, #112227 50%, #0c1519 100%)",
              padding: "80px 16px 90px",
            }}
          >
            <div className="container" style={{ maxWidth: "1140px" }}>
              <div style={{ display: "grid", gap: "64px" }}>
                {PROJECTS.map((proj) => (
                  <article
                    key={proj.title}
                    className="project-scroll-card"
                    style={{
                      background: "#ffffff",
                      borderRadius: "24px",
                      overflow: "hidden",
                      boxShadow: "0 28px 65px rgba(0,0,0,0.32)",
                      border: "1px solid rgba(42, 117, 123, 0.28)",
                    }}
                  >
                    <div className="row g-0 align-items-stretch">
                      <div className="col-lg-6" style={{ background: "#f1f7f6" }}>
                        <img
                          src={proj.image}
                          alt={proj.title}
                          style={{
                            width: "100%",
                            height: "100%",
                            minHeight: "300px",
                            maxHeight: "480px",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      </div>
                      <div
                        className="col-lg-6"
                        style={{
                          padding: "36px 32px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          color: "#1E2436",
                        }}
                      >
                        <div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              marginBottom: "10px",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "12px",
                                letterSpacing: "0.22em",
                                textTransform: "uppercase",
                                color: "#2A757B",
                                fontWeight: 700,
                              }}
                            >
                              Project {proj.number}
                            </span>
                            <span
                              style={{
                                fontSize: "12px",
                                padding: "4px 12px",
                                borderRadius: "999px",
                                background: "#e8f4f3",
                                color: "#2A757B",
                                fontWeight: 600,
                              }}
                            >
                              {proj.timeline}
                            </span>
                          </div>

                          <h2
                            style={{
                              fontFamily: "var(--spectral), serif",
                              fontSize: "clamp(26px, 3vw, 36px)",
                              fontWeight: 600,
                              color: "#1E2436",
                              marginBottom: "6px",
                            }}
                          >
                            {proj.title}
                          </h2>

                          {proj.tagline && (
                            <p
                              style={{
                                fontSize: "14px",
                                fontStyle: "italic",
                                color: "#2A757B",
                                fontWeight: 600,
                                marginBottom: "12px",
                              }}
                            >
                              “{proj.tagline}”
                            </p>
                          )}

                          <div
                            style={{
                              maxHeight: "230px",
                              overflowY: "auto",
                              paddingRight: "8px",
                              marginTop: "12px",
                              marginBottom: "20px",
                              fontSize: "14px",
                              lineHeight: 1.7,
                              color: "#334155",
                            }}
                          >
                            {proj.paragraphs.map((p, idx) => (
                              <p key={idx} style={{ marginBottom: "10px" }}>
                                {p}
                              </p>
                            ))}
                          </div>
                        </div>

                        <div
                          style={{
                            paddingTop: "16px",
                            borderTop: "1px solid #e2e8f0",
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "12px",
                          }}
                        >
                          <div style={{ fontSize: "13px", color: "#475569" }}>
                            <div>
                              <strong style={{ color: "#1E2436" }}>Client:</strong> {proj.client}
                            </div>
                          </div>
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              background: "#2A757B",
                              color: "#ffffff",
                              padding: "10px 22px",
                              borderRadius: "999px",
                              fontSize: "13px",
                              fontWeight: 600,
                              textDecoration: "none",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                            }}
                          >
                            <span>Visit Website</span>
                            <i className="bi bi-box-arrow-up-right"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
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
