// js/custom.js — Revised / robust version

// START TRACKPAD DETECTION ADDITION
let isTrackpad = false;
window.addEventListener("wheel", function (e) {
  if (isTrackpad) return;
  // Trackpad detection heuristics
  const isFloat = !Number.isInteger(e.deltaY) || !Number.isInteger(e.deltaX);
  const isSmall = Math.abs(e.deltaY) < 120 && (e.deltaY !== 0) && (Math.abs(e.deltaY) % 120 !== 0) && (Math.abs(e.deltaY) % 100 !== 0);
  const hasHorizontal = e.deltaX !== 0;

  if (isFloat || isSmall || hasHorizontal) {
    isTrackpad = true;
    console.log("Trackpad detected, bypassing custom scroll snapping/hijacking.");
  }
}, { passive: true });
// END TRACKPAD DETECTION ADDITION

// enquiry now custom modal
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("customModal");
  const openBtn = document.getElementById("openModal");
  const closeBtn = modal?.querySelector(".closeModal");

  if (!modal || !openBtn || !closeBtn) return;

  let scrollY = 0;
  let paused = false;
  let disabledObservers = [];

  /* -------------------------
   OPEN MODAL
-------------------------- */
  function openModal(e) {
    e.preventDefault();

    // Save current scroll
    scrollY = window.scrollY || 0;

    // 🔥 Pause ScrollSmoother (CRITICAL)
    if (window.smoother && !paused) {
      smoother.paused(true);
      paused = true;
    }

    // 🔥 Disable ALL ScrollTriggers
    ScrollTrigger.getAll().forEach((st) => st.disable(false));

    // 🔥 Disable ALL GSAP Observers (wheel + touch hijack)
    if (window.Observer && Observer.getAll) {
      disabledObservers = Observer.getAll();
      disabledObservers.forEach((o) => o.disable());
    }

    // Lock body scroll
    document.body.classList.add("modal-open");
    document.body.style.top = `-${scrollY}px`;

    // Show modal
    modal.style.display = "flex";
  }

  /* -------------------------
   CLOSE MODAL
-------------------------- */
  function closeModal() {
    modal.style.display = "none";

    // Restore body scroll
    document.body.classList.remove("modal-open");
    document.body.style.top = "";
    window.scrollTo(0, scrollY);

    // 🔥 Resume ScrollSmoother
    if (window.smoother && paused) {
      smoother.paused(false);
      smoother.scrollTop(scrollY);
      paused = false;
    }

    // 🔥 Re-enable ScrollTriggers
    ScrollTrigger.getAll().forEach((st) => st.enable(false));

    // 🔥 Re-enable Observers
    disabledObservers.forEach((o) => o.enable());
    disabledObservers = [];
  }

  /* -------------------------
   EVENTS
-------------------------- */
  openBtn?.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);

  // Outside click
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.style.display === "flex") {
      closeModal();
    }
  });
});
const modal1 = document.querySelector(".modal-content-new");
const customModal = document.querySelector("#customModal");

if (modal1) {
  modal1.addEventListener("wheel", function (e) {
    e.stopPropagation(); // prevent outer scroll from hijacking
  });
}

const openBtn = document.getElementById("openModal");

if (openBtn) {
  // Add active class on click
  openBtn?.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation(); // prevent closing when clicking the button
    openBtn.classList.add("active");
  });

  // Remove active class when clicking anywhere else
  document.addEventListener("click", function () {
    openBtn.classList.remove("active");
  });
}
// enquiry now custom modal
$(document).ready(function () {
  function closeMobileNav() {
    $(".toogleBtn").removeClass("btnActive");
    $(".headerArea").removeClass("mobActive");
    $(".hasdropdown").removeClass("showDropdown");
  }

  $(".toogleBtn").off("click.mobnav").on("click.mobnav", function () {
    $(this).toggleClass("btnActive");
    $(".headerArea").toggleClass("mobActive");
    if (!$(".headerArea").hasClass("mobActive")) {
      $(".hasdropdown").removeClass("showDropdown");
    }
  });

  $(".dropdowntitlle").off("click.mobnav").on("click.mobnav", function (e) {
    if (window.innerWidth <= 992) {
      e.preventDefault();
    }
    $(".hasdropdown").toggleClass("showDropdown");
  });

  // Close mobile nav immediately whenever any actual navigation link is clicked
  $(".menuWrapper ul.menunav").off("click.mobnavlink", "a").on("click.mobnavlink", "a", function (e) {
    const href = $(this).attr("href") || "";
    const isDropdownToggle = $(this).closest(".dropdowntitlle").length > 0 && window.innerWidth <= 992;
    if (isDropdownToggle || href === "#") {
      e.preventDefault();
      return;
    }
    closeMobileNav();
  });

  window.addEventListener("pageshow", closeMobileNav);
});

// -------------------------------
// Utility: debounce
// -------------------------------
function debounce(fn, wait = 100) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

function interruptScroll() {
  gsap.killTweensOf(window);
  if (smoother) gsap.killTweensOf(smoother);
}

// -------------------------------
// 1) Register GSAP plugins (safe)
// -------------------------------
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

// provide a sane default for pin behavior (reduces jumpiness)
ScrollTrigger.defaults({ anticipatePin: 1 });

// -------------------------------
// 2) Hold references (safe queries)
// -------------------------------
const page = document.getElementById("page");
const loader = document.querySelector(".loader");
const animationContainer = document.querySelector(".animation-container");
const herobanner = document.querySelector(".herobanner");
const headerArea = document.querySelector(".headerArea");
const frameOuter = document.querySelector(".frameOuter");
const imagesFrames = document.querySelectorAll(".frame-image");
const imperialText = document.querySelector(".text-wrapper");

// -------------------------------
// 3) Create ScrollSmoother (but keep ref for updates)
// -------------------------------
let smoother;
function initSmoother() {
  try {
    const isTouchOrMobile =
      window.innerWidth <= 991 ||
      (typeof ScrollTrigger !== "undefined" && ScrollTrigger.isTouch > 0);
    if (isTouchOrMobile) {
      document.documentElement.style.overflowY = "auto";
      document.body.style.overflowY = "auto";
      const sw = document.getElementById("smooth-wrapper");
      const sc = document.getElementById("smooth-content");
      if (sw) {
        sw.style.position = "static";
        sw.style.overflow = "visible";
        sw.style.height = "auto";
      }
      if (sc) {
        sc.style.transform = "none";
      }
      return;
    }
    if (!smoother) {
      smoother = ScrollSmoother.create({
        smooth: 1.8,
        effects: true,
        smoothTouch: 0,
        normalizeScroll: false,
      });
      smoother.scrollTop(0);
      smoother.scrollTo(0, true);
      // if typeof ('window.setScroll') !== function
      // gsap.ticker.add(() => smoother.setScroll(0));

      requestAnimationFrame(() => {
        smoother.scrollTop(0);
        smoother.scrollTo(0, true);
      });
    }
  } catch (err) {
    // if creation fails, log but continue
    console.warn("ScrollSmoother failed to init:", err);
  }
}

// -------------------------------
// 4) Safe ScrollTrigger refresh helper
// -------------------------------
const safeRefresh = debounce(() => {
  if (document.fullscreenElement || document.webkitFullscreenElement) return;
  try {
    // If smoother exists, update it before/after refresh
    if (smoother && typeof smoother.update === "function") {
      smoother.update();
    }
    ScrollTrigger.refresh();
    if (smoother && typeof smoother.update === "function") {
      // small extra tick to let smoother adapt
      setTimeout(() => smoother.update(), 50);
    }
  } catch (e) {
    console.warn("safeRefresh error:", e);
  }
}, 120);

// also expose a direct function to call when needed (never hijack scroll position on mobile)
function refreshNow() {
  setTimeout(() => {
    safeRefresh();
  }, 100);
}

// -------------------------------
// 5) Loader animation (keeps your logic but guarded)
// -------------------------------

function loaderFlow() {
  if (
    !animationContainer ||
    !imagesFrames ||
    imagesFrames.length === 0 ||
    !imperialText
  ) {
    // nothing to do
    return;
  }

  if (loader && window.innerWidth > 991) {
    document.body.style.overflow = "hidden";
  }

  imperialText.classList.add("text-animation");

  let currentImageIndex = 0;
  const totalImages = imagesFrames.length;
  let imageInterval;

  function switchImage() {
    if (currentImageIndex === 1) {
    }
    currentImageIndex++;
    if (currentImageIndex < totalImages) {
      imagesFrames[currentImageIndex].classList.add("active");
    } else {
      clearInterval(imageInterval);

      // nice fade/zoom then unhide
      setTimeout(() => {
        animationContainer.classList.add("zoom-out");
        loader.classList.add("zoom-out");
        imagesFrames[totalImages - 1].classList.add("zoom-out");
      }, 200);

      setTimeout(() => {
        if (herobanner) herobanner.classList.add("show");
        if (headerArea) headerArea.classList.add("show");
        if (loader) {
          loader.style.display = "none";
          document.body.style.overflow = "auto";
        }

        if (smoother) {
          smoother.scrollTop(0);
          smoother.scrollTo(0, true);
          requestAnimationFrame(() => {
            smoother.scrollTop(0);
            smoother.scrollTo(0, true);
          });
        } else {
          window.scrollTo(0, 0);
        }

        // refresh triggers once loader hides and layout settles
        if (typeof ScrollTrigger !== "undefined") {
          ScrollTrigger.refresh(true);
        }
        safeRefresh();
      }, 1200);
    }
  }

  setTimeout(() => {
    imageInterval = setInterval(switchImage, 500);
  }, 1300);

  // header show (works whether load already fired or not)
  const scheduleHeaderShow = () => {
    setTimeout(() => {
      if (headerArea) headerArea.classList.add("show");
    }, 4000);
  };
  if (document.readyState === "complete") {
    scheduleHeaderShow();
  } else {
    window.addEventListener("load", () => {
      window.scrollTo(0, 0);
      scheduleHeaderShow();
    });
  }
}

window.onload = loaderFlow();

// -------------------------------
// 6) Core animation setup (executed after window.load)
// -------------------------------
function setupAnimations() {
  try {
    initSmoother();

    // HERO: scale + blur on scroll (desktop only — avoids mobile GPU lag)
    if (document.querySelector(".herobanner img") && window.innerWidth > 991) {
      gsap.to(".herobanner img", {
        scale: 1.5,
        filter: "blur(10px)",
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".herobanner",
          start: "bottom bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Smooth natural scroll from HERO -> SERVICES -> OUR WORK (no forced Observer/snap bounce)

    // Click event on SCROLL DOWN

    // function scrollToOffering() {
    //   ScrollTrigger.create({
    //     trigger: ".outerWrapper",
    //     start: "top top",
    //     end: () => {
    //       const offering = document.querySelector(".offeringsec");
    //       return "+=" + (offering.offsetHeight - window.innerHeight);
    //     },
    //     pin: true,
    //     pinSpacing: true,
    //     anticipatePin: 1,
    //   });
    // }
    if (document.querySelector(".herobanner") && document.querySelector(".offeringsec")) {
      if (document.querySelector(".outerWrapper") && window.innerWidth > 991) {
        ScrollTrigger.create({
          trigger: ".outerWrapper",
          start: "top top",
          end: () => {
            const offering = document.querySelector(".offeringsec");
            return "+=" + Math.max(120, (offering ? offering.offsetHeight : 0) - window.innerHeight);
          },
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        });
      }
      const scrollBtn = document.getElementById("scrollBtn");

      if (scrollBtn) {
        scrollBtn?.addEventListener("click", function (e) {
          e.preventDefault();

          if (!smoother) return;

          smoother.scrollTo("#offeringsecId", true);
        });
      }
    }

    // PIN SECTION BACKGROUND (core)
    // try {
    //   if (
    //     document.querySelector(".sectionWrapper") &&
    //     document.querySelector(".sectionbg")
    //   ) {
    //     ScrollTrigger.create({
    //       trigger: ".sectionWrapper",
    //       start: "top top",
    //       end: "bottom bottom",
    //       pin: ".sectionbg",
    //       pinSpacing: false,
    //     });
    //   }
    // } catch (err) {
    //   console.warn("sectionWrapper pin creation failed:", err);
    // }

    // Header color change when entering offeringsec
    if (document.querySelector(".offeringsec") && headerArea) {
      try {
        ScrollTrigger.create({
          trigger: ".offeringsec",
          start: "top 5%",
          end: "bottom top",
          onEnter: () => headerArea.classList.add("white-text"),
          onLeave: () => headerArea.classList.remove("white-text"),
          onEnterBack: () => headerArea.classList.add("white-text"),
          onLeaveBack: () => headerArea.classList.remove("white-text"),
        });
      } catch (e) {
        console.warn("offeringsec header trigger error:", e);
      }
    }

    if (document.querySelector(".your_vision") && headerArea) {
      try {
        ScrollTrigger.create({
          trigger: ".your_vision",
          start: "top 0%",
          end: "bottom top",
          onEnter: () => headerArea.classList.add("white-text"),
          onLeave: () => headerArea.classList.remove("white-text"),
          onEnterBack: () => headerArea.classList.add("white-text"),
          onLeaveBack: () => headerArea.classList.remove("white-text"),
        });
      } catch (e) {
        console.warn("offeringsec header trigger error:", e);
      }
    }

    if (document.querySelector(".your_vision")) {
      gsap.to(".headerArea", {
        scrollTrigger: {
          trigger: ".your_vision",
          start: "top 50%",
          end: "bottom 0",
          scrub: 2,

          onEnter: () => headerArea.classList.add("white-textrnd"),
          onLeave: () => headerArea.classList.remove("white-textrnd"),
          onEnterBack: () => headerArea.classList.add("white-textrnd"),
          onLeaveBack: () => headerArea.classList.remove("white-textrnd"),
        },
      });
    }

    if (document.querySelector("#worldwideID")) {
      ScrollTrigger.create({
        trigger: "#worldwideID",
        start: "top 0%",
        end: "bottom top",
        onEnter: () => {
          document.querySelector(".headerArea").classList.add("white-text");
          // document.querySelector(".site-header").classList.add("active");
        },
        onLeaveBack: () => {
          document.querySelector(".headerArea").classList.remove("white-text");
          // document.querySelector(".site-header").classList.remove("active");
        },
      });
    }

    // Section Wrapper scale & blur (desktop only so mobile Services never shrinks/skips)
    if (document.querySelector(".sectionWrapper") && window.innerWidth > 991) {
      gsap.to(".sectionWrapper", {
        scale: 0.5,
        filter: "blur(8px)",
        ease: "none",
        scrollTrigger: {
          trigger: ".sectionWrapper",
          start: "bottom 50%",
          end: "bottom top",
          scrub: 0.3,
        },
      });
    }

    if (document.querySelector(".offeringInner") && window.innerWidth > 991) {
      gsap.to(".offeringInner", {
        top: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".offeringsec",
          start: "top 85%",
          end: "bottom 0",
          scrub: 0.4,
        },
      });

      ScrollTrigger.matchMedia({
        "(max-width: 1400px)": function () {
          ScrollTrigger.create({
            trigger: ".offeringsec",
            start: "top 20%",
            end: "bottom 0",
            onLeaveBack: () => {
              gsap.to(".offeringInner", {
                top: 200,
                duration: 1.2,
                ease: "power3.out",
              });
            },
          });
        },
        "(min-width: 1401px)": function () {
          ScrollTrigger.create({
            trigger: ".offeringsec",
            start: "top 20%",
            end: "bottom 0",
            onLeaveBack: () => {
              gsap.to(".offeringInner", {
                top: 400,
                duration: 1.2,
                ease: "power3.out",
              });
            },
          });
        },
      });
    }

    // BLUR TEXT CHARACTER ANIMATION (desktop only — no animation between Hero & Services on mobile)
    if (window.innerWidth > 991) {
      const h6Elements = document.querySelectorAll(
        ".offeringsec .sectionTitle h6.blurtext",
      );
      h6Elements.forEach((h6) => {
        try {
          const nodes = Array.from(h6.childNodes);
          h6.innerHTML = "";
          nodes.forEach((node) => {
            if (node.nodeName === "BR") {
              h6.appendChild(document.createElement("br"));
            } else if (node.nodeType === 3) {
              node.textContent.split("").forEach((char) => {
                const span = document.createElement("span");
                span.classList.add("char");
                span.innerHTML = char === " " ? "&nbsp;" : char;
                h6.appendChild(span);
              });
            }
          });

          gsap.to(h6.querySelectorAll(".char"), {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            stagger: 0.05,
            ease: "power1.out",
            scrollTrigger: {
              trigger: h6,
              start: "top 90%",
              end: "top 85%",
              scrub: true,
            },
          });
        } catch (err) {
          console.warn("char animation error for h6:", err);
        }
      });

      // Section title scale with controlled mapping
      if (document.querySelector(".offeringsec .sectionTitle")) {
        gsap.to(".offeringsec .sectionTitle", {
          scrollTrigger: {
            trigger: ".offeringsec .sectionTitle",
            start: "top 90%",
            end: "top 50%",
            scrub: true,
            onUpdate: (self) => {
              const progress = self.progress;

              let scaleValue, opacityValue, blurValue;

              // 1) First segment (0 to 0.111)
              if (progress < 0.111) {
                scaleValue = gsap.utils.mapRange(0, 0.111, 1.5, 1, progress);
                opacityValue = gsap.utils.mapRange(0, 0.111, 0.5, 1, progress);
                blurValue = gsap.utils.mapRange(0, 0.111, 8, 0, progress);
              }
              // 2) Middle segment (0.111 to 0.444)
              else if (progress <= 0.444) {
                scaleValue = 1;
                opacityValue = 1;
                blurValue = 0;
              }
              // 3) Final segment (0.444 to end)
              else {
                scaleValue = gsap.utils.mapRange(0.444, 1, 1, 0.7, progress);
                opacityValue = gsap.utils.mapRange(0.444, 1, 1, 0.8, progress);
                blurValue = gsap.utils.mapRange(0.444, 1, 0, 0, progress);
              }

              gsap.set(".offeringsec .sectionTitle", {
                scale: scaleValue,
                opacity: opacityValue,
                filter: `blur(${blurValue}px)`,
              });
            },
          },
        });
      }
    }

    // OFFERING SLIDER init — safe: wait for Swiper object
    try {
      if (window.Swiper && document.querySelector(".offeringSlider")) {
        new Swiper(".offeringSlider", {
          slidesPerView: 2,
          spaceBetween: 0,
          speed: 800,
          centeredSlides: true,
          loop: document.querySelectorAll(".offeringSlider .swiper-slide").length >= 6,
          navigation: {
            nextEl: ".offeringSliderWrapper .swiper-button-next",
            prevEl: ".offeringSliderWrapper .swiper-button-prev",
          },
          breakpoints: {
            768: {
              slidesPerView: 3,
              spaceBetween: 3,
              centeredSlides: true,
            },
          },
        });

        // unblur the slider container when it gets into view
        gsap.to(".offeringSliderWrapper", {
          scale: 1,
          filter: "blur(0px)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".offeringSliderWrapper",
            start: "top 100%",
            end: "top 50%",
            scrub: true,
          },
        });
      }
    } catch (e) {
      console.warn("Swiper init error:", e);
    }

    // =========================================
    // COMMITMENT VIDEO – FULL & FIXED CODE
    // =========================================

    // ---------- AUTOPLAY HELPER (DO NOT REMOVE)
    function forceVideoPlay(video) {
      if (!video) return;

      video.muted = true; // required for autoplay
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // retry once layout & scroll settle
          setTimeout(() => {
            video.play().catch(() => { });
          }, 500);
        });
      }
    }

    // ---------- MAIN VIDEO LOGIC
    const video = document.querySelector(".CommitmentvideoWrapper video");

    if (video) {
      /* ---------------------------------
     AUTOPLAY FIX (MOST IMPORTANT)
  ----------------------------------*/

      // Play when section enters viewport
      ScrollTrigger.create({
        trigger: ".secSpacer",
        start: "top 80%",
        once: true,
        onEnter: () => forceVideoPlay(video),
      });

      // Fallback on load (refresh / hard reload safety)
      window.addEventListener("load", () => {
        setTimeout(() => {
          forceVideoPlay(video);
        }, 1200); // matches loader + smoother timing
      });

      /* ---------------------------------
     OPTIONAL: PAUSE WHEN VIDEO IS HIDDEN
  ----------------------------------*/
      if (document.querySelector(".reserchDevelopment")) {
        ScrollTrigger.create({
          trigger: ".reserchDevelopment",
          start: "top top",
          onEnter: () => video.pause(),
          onLeaveBack: () => forceVideoPlay(video),
        });
      }

      /* ---------------------------------
     CUSTOM VIDEO CONTROLS (UNCHANGED)
  ----------------------------------*/
      try {
        const soundBtn = document.querySelector("#soundBtn i");
        const playPauseBtn = document.querySelector("#playpause i");
        const fullscreenBtn = document.querySelector("#fullscreen i");

        // SOUND TOGGLE
        if (document.querySelector("#soundBtn")) {
          document.querySelector("#soundBtn")?.addEventListener("click", () => {
            video.muted = !video.muted;

            if (video.muted) {
              soundBtn?.classList.remove("bi-volume-up-fill");
              soundBtn?.classList.add("bi-volume-mute-fill");
            } else {
              soundBtn?.classList.remove("bi-volume-mute-fill");
              soundBtn?.classList.add("bi-volume-up-fill");
            }
          });
        }

        // PLAY / PAUSE
        if (document.querySelector("#playpause")) {
          document.querySelector("#playpause")?.addEventListener("click", () => {
            if (video.paused) {
              video.play();
              playPauseBtn?.classList.remove("bi-play-fill");
              playPauseBtn?.classList.add("bi-pause");
            } else {
              video.pause();
              playPauseBtn?.classList.remove("bi-pause");
              playPauseBtn?.classList.add("bi-play-fill");
            }
          });
        }

        // FULLSCREEN
        if (document.querySelector("#fullscreen")) {
          document
            .querySelector("#fullscreen")
            .addEventListener("click", () => {
              if (!document.fullscreenElement) {
                if (video.requestFullscreen) video.requestFullscreen();
                else if (video.webkitRequestFullscreen)
                  video.webkitRequestFullscreen();
                else if (video.msRequestFullscreen) video.msRequestFullscreen();

                fullscreenBtn?.classList.remove("bi-fullscreen");
                fullscreenBtn?.classList.add("bi-fullscreen-exit");
              } else {
                if (document.exitFullscreen) document.exitFullscreen();
                else if (document.webkitExitFullscreen)
                  document.webkitExitFullscreen();
                else if (document.msExitFullscreen) document.msExitFullscreen();

                fullscreenBtn?.classList.remove("bi-fullscreen-exit");
                fullscreenBtn?.classList.add("bi-fullscreen");
              }
            });
        }
      } catch (e) {
        console.warn("Commitment video controls error:", e);
      }
    }

    // Research & Development section triggers (robust)
    try {
      if (document.querySelector(".videoControl")) {
        ScrollTrigger.create({
          trigger: ".videoControl",
          start: "top 80%",
          toggleClass: { targets: ".videoControl", className: "move" },
        });

        // ScrollTrigger.create({
        //   trigger: ".videoControl",
        //   start: "top 70%",
        //   toggleClass: { targets: ".videoControl", className: "active" },
        // });

        if (
          window.innerWidth > 992 &&
          document.querySelector(".videoControl")
        ) {
          gsap.to(".videoControl .col-lg-4", {
            opacity: 0,
            filter: "blur(10px)",
            transformOrigin: "center center",
            scrollTrigger: {
              trigger: ".videoControl",
              start: "top 75%",
              end: "top 20%",
              scrub: true,
              toggleActions: "play none none reverse",
            },
          });

          ScrollTrigger.refresh();
        }

        if (
          window.innerWidth < 991 &&
          document.querySelector(".videoControl")
        ) {
          gsap.to(".videoControl .col-lg-4", {
            opacity: 0,
            filter: "blur(10px)",
            transformOrigin: "center center",
            scrollTrigger: {
              trigger: ".videoControl",
              start: "top 50%",
              end: "top 20%",
              scrub: true,
              toggleActions: "play none none reverse",
            },
          });

          ScrollTrigger.refresh();
        }
      }

      // rndtext-wrapper animations
      if (document.querySelector(".rndtext-wrapper h2")) {
        gsap.to(".rndtext-wrapper h2", {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          transformOrigin: "center center",
          scrollTrigger: {
            trigger: ".rndtext-wrapper h2",
            start: "top 75%",
            end: "bottom 65%",
            scrub: true,
            toggleActions: "play none none reverse",
          },
        });
      }
      if (document.querySelector(".logoMark img")) {
        gsap.to(".logoMark img", {
          y: 0,
          transformOrigin: "center center",
          scrollTrigger: {
            trigger: ".logoMark",
            start: "top 40%",
            end: "bottom 65%",
            scrub: true,
            toggleActions: "play none none reverse",
          },
        });
      }

      // background scale for video control
      if (document.querySelector(".videocontrolBg") && document.querySelector(".videoControl")) {
        gsap.to(".videocontrolBg", {
          scale: 1,
          opacity: 1,
          transformOrigin: "center center",
          scrollTrigger: {
            trigger: ".videoControl",
            start: "top 75%",
            end: "bottom 60%",
            scrub: true,
          },
        });
      }
    } catch (e) {
      console.warn("R&D triggers error:", e);
    }

    // Pinning rndSection things; guard against missing elements
    try {
      if (
        document.querySelector(".rndSection") &&
        document.querySelector(".rndsecWrapOuter")
      ) {
        // ScrollTrigger.create({
        //   trigger: ".rndSection",
        //   start: "top top",
        //   end: "bottom bottom",
        //   pin: ".rndsecWrapOuter",
        //   pinSpacing: true,
        //   markers: false,
        // });

        if (
          window.innerWidth > 767.98 &&
          document.querySelector(".rndsecWrapOuter")
        ) {
          ScrollTrigger.create({
            trigger: ".rndSection",
            start: "top top",
            end: "bottom bottom",
            pin: ".rndsecWrapOuter",
            pinSpacing: true,
            markers: false,
          });
        }
      }

      if (
        document.querySelector(".reserchDevelopment") &&
        document.querySelector(".rnd-textouter")
      ) {
        ScrollTrigger.create({
          trigger: ".reserchDevelopment",
          start: "top top",
          end: "bottom bottom",
          pin: ".rnd-textouter",
          pinSpacing: true,
          markers: false,
          onEnter: () => {
            document.querySelector(".rnd-textouter")?.classList.add("active");
            document
              .querySelector(".CommitmentvideoWrapper")
              ?.classList.add("deactive");
          },
          onEnterBack: () => {
            document.querySelector(".rnd-textouter")?.classList.add("active");
            document
              .querySelector(".CommitmentvideoWrapper")
              ?.classList.add("deactive");
          },
          onLeaveBack: () => {
            document
              .querySelector(".rnd-textouter")
              ?.classList.remove("active");
            document
              .querySelector(".CommitmentvideoWrapper")
              ?.classList.remove("deactive");
          },
        });
      }
    } catch (e) {
      console.warn("rnd-section pin error:", e);
    }

    if (window.innerWidth >= 768 && window.innerWidth < 992 && document.querySelector(".rndsecWrapOuter")) {
      try {
        if (document.querySelector("#secondText")) {
          gsap.to(".rnd02", {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#secondText",
              start: "top 60%",
              end: "top 65%",
              scrub: true,
            },
          });
          gsap.to("#secondText", {
            opacity: 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: "#secondText",
              start: "top 60%",
              end: "top 65%",
              scrub: true,
            },
          });
        }
        if (document.querySelector("#thirdText")) {
          gsap.to(".rnd03", {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#thirdText",
              start: "top 60%",
              end: "top 65%",
              scrub: true,
            },
          });
        }
        if (document.querySelector("#fourthText")) {
          gsap.to(".rnd04", {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#fourthText",
              start: "top 60%",
              end: "top 65%",
              scrub: true,
            },
          });
        }
        if (document.querySelector("#fifthText") && document.querySelector(".rnd05")) {
          gsap.to(".rnd05", {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#fifthText",
              start: "top 65%",
              end: "top 55%",
              scrub: true,
            },
          });
        }
        if (
          document.querySelector("#fifthText") &&
          document.querySelector(".rndsecWrapOuter")
        ) {
          ScrollTrigger.create({
            trigger: "#fifthText",
            start: "top 50%",
            end: "top 30%", // small range just to detect position
            onEnter: () =>
              document
                .querySelector(".rndsecWrapOuter")
                .classList.add("imgdeactive"),
            onEnterBack: () =>
              document
                .querySelector(".rndsecWrapOuter")
                .classList.add("imgdeactive"),
            onLeaveBack: () =>
              document
                .querySelector(".rndsecWrapOuter")
                .classList.remove("imgdeactive"),
          });
        }
      } catch (e) {
        console.warn("rnd small transitions error:", e);
      }
    }

    if (window.innerWidth > 767.98 && document.querySelector(".rndsecWrapOuter")) {
      try {
        if (document.querySelector("#secondText")) {
          gsap.to(".rnd02", {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#secondText",
              start: "top 29%",
              end: "top 30%",
              scrub: true,
            },
          });
          gsap.to("#secondText", {
            opacity: 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: "#secondText",
              start: "top 29%",
              end: "top 30%",
              scrub: true,
            },
          });
        }
        if (document.querySelector("#thirdText")) {
          gsap.to(".rnd03", {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#thirdText",
              start: "top 29%",
              end: "top 30%",
              scrub: true,
            },
          });
        }
        if (document.querySelector("#fourthText")) {
          gsap.to(".rnd04", {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#fourthText",
              start: "top 29%",
              end: "top 30%",
              scrub: true,
            },
          });
        }
        if (document.querySelector("#fifthText") && document.querySelector(".rnd05")) {
          gsap.to(".rnd05", {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#fifthText",
              start: "top 65%",
              end: "top 55%",
              scrub: true,
            },
          });
        }
        if (
          document.querySelector("#fifthText") &&
          document.querySelector(".rndsecWrapOuter")
        ) {
          ScrollTrigger.create({
            trigger: "#fifthText",
            start: "top 20%",
            end: "top 10%", // small range just to detect position
            onEnter: () =>
              document
                .querySelector(".rndsecWrapOuter")
                .classList.add("imgdeactive"),
            onEnterBack: () =>
              document
                .querySelector(".rndsecWrapOuter")
                .classList.add("imgdeactive"),
            onLeaveBack: () =>
              document
                .querySelector(".rndsecWrapOuter")
                .classList.remove("imgdeactive"),
          });
        }
      } catch (e) {
        console.warn("rnd small transitions error:", e);
      }
    }
    // small text/image transitions inside rndSection (keep behavior but safe)

    if (document.querySelector(".reserchDevelopment")) {
      gsap.to(".headerArea", {
        scrollTrigger: {
          trigger: ".reserchDevelopment",
          start: "top 20%",
          end: "bottom 100%",
          scrub: 2,

          onEnter: () => headerArea.classList.add("white-textrnd"),
          onLeave: () => headerArea.classList.remove("white-textrnd"),
          onEnterBack: () => headerArea.classList.add("white-textrnd"),
          onLeaveBack: () => headerArea.classList.remove("white-textrnd"),
        },
      });
    }

    // final guard: a general little scale/blur on reserchDevelopment leaving viewport
    if (document.querySelector(".reserchDevelopment")) {
      gsap.to(".reserchDevelopment", {
        scale: 0.5,
        // opacity: 0,
        filter: "blur(8px)",
        transformOrigin: "center center",
        scrollTrigger: {
          trigger: ".reserchDevelopment",
          start: "bottom 85%",
          end: "bottom 100%",
          scrub: 3,
        },
      });
    }

    // ===============================
    // COLLABORATE SECTION ANIMATIONS
    // ===============================
    try {
      if (document.querySelector(".collaborateSec")) {
        // section move
        gsap.to(".collaborateSec", {
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".collaborateSec",
            start: "top 60%",
            end: "top 40%",
            scrub: true,
          },
        });
        // Blur section wrapper on enter
        gsap.to(".collaborateSec .collaborateSecWrapper", {
          filter: "blur(0px)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".collaborateSec",
            start: "top 75%",
            end: "top 30%",
            scrub: 1.5,
            onEnter: () =>
              document
                .querySelector(".collaborateSecWrapper")
                ?.classList.add("active"),
            onLeaveBack: () =>
              document
                .querySelector(".collaborateSecWrapper")
                ?.classList.remove("active"),
          },
        });

        // Move second span text into place
        if (document.querySelector(".collaborateSec .secSpan2")) {
          gsap.to(".collaborateSec .secSpan2", {
            x: 0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".collaborateSec",
              start: "top 75%",
              end: "top 30%",
              scrub: 1,
            },
          });
        }

        if (document.querySelector(".collaborateSec .secSpan1")) {
          gsap.to(".collaborateSec .secSpan1", {
            x: 0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".collaborateSec",
              start: "top 75%",
              end: "top 30%",
              scrub: 1,
            },
          });
        }

        // Move paragraph into place
        if (document.querySelector(".collaborateSec .collaboratePara")) {
          gsap.to(".collaborateSec .collaboratePara", {
            x: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".collaborateSec",
              start: "top 75%",
              end: "top 30%",
              scrub: 1,
            },
          });
        }

        // move LH
        if (document.querySelector(".collaborateSec .lh")) {
          gsap.to(".collaborateSec .lh", {
            y: 0,
            opacity: 1,
            // ease: "power3.out",
            scrollTrigger: {
              trigger: ".collaborateSec",
              start: "top 75%",
              end: "top 30%",
              scrub: true,
            },
          });
        }

        // move RH
        if (document.querySelector(".collaborateSec .rh")) {
          gsap.to(".collaborateSec .rh", {
            y: 0,
            opacity: 1,
            // ease: "power3.out",
            scrollTrigger: {
              trigger: ".collaborateSec",
              start: "top 75%",
              end: "top 30%",
              scrub: true,
            },
          });
        }

        // move peopleHolder
        if (document.querySelector(".collaborateSec .peopleHolder")) {
          gsap.to(".collaborateSec .peopleHolder", {
            y: 0,
            opacity: 1,
            // ease: "power3.out",
            scrollTrigger: {
              trigger: ".collaborateSec",
              start: "top 75%",
              end: "top 30%",
              scrub: true,
            },
          });
        }
      }
    } catch (e) {
      console.warn("collaborateSec animation error:", e);
    }

    // ===============================
    // footer ANIMATIONS
    // ===============================

    // -----------------------------------
    // Toggle .opacitylow on headerArea
    // when footerArea enters the viewport
    // -----------------------------------

    if (
      document.querySelector(".footerArea") &&
      document.querySelector(".headerArea")
    ) {
      ScrollTrigger.create({
        trigger: ".footerArea",
        start: "top 20%", // footer just starts entering viewport
        end: "bottom top", // footer completely leaves viewport
        onEnter: () => {
          document.querySelector(".headerArea").classList.add("opacitylow");
        },
        onLeaveBack: () => {
          document.querySelector(".headerArea").classList.remove("opacitylow");
        },
        onEnterBack: () => {
          document.querySelector(".headerArea").classList.add("opacitylow");
        },
        onLeave: () => {
          document.querySelector(".headerArea").classList.remove("opacitylow");
        },
      });
    }

    // footer move to top
    if (document.querySelector(".footerArea")) {
      if (window.innerWidth > 991 && document.querySelector(".footerArea")) {
        ScrollTrigger.create({
          trigger: ".footerArea",
          start: "top 85%",
          // once: true,
          onEnter: () => {
            const footer = document.querySelector(".footerArea");
            const footerHeight = footer.offsetHeight;
            const viewportHeight = window.innerHeight;

            const scrollY =
              footer.getBoundingClientRect().top +
              window.pageYOffset +
              footerHeight -
              viewportHeight;

            if (smoother) {
              if (isTrackpad) return; // ADDED: Bypassed for trackpad scroll jumping
              smoother.scrollTo(scrollY, {
                duration: 1.2, // 👈 smoothness control
                ease: "power2.out", // 👈 easing
              });
            }
          },
        });
      }
    }

    const colloffsetValue = 30;
    if (document.querySelector(".reserchDevelopment")) {
      if (
        window.innerWidth > 767.98 &&
        document.querySelector(".reserchDevelopment")
      ) {
        console.log("offset");

        ScrollTrigger.create({
          trigger: ".reserchDevelopment",
          start: "bottom 90%",
          end: "bottom top",
          onEnter: () => {
            if (smoother) {
              if (isTrackpad) return; // ADDED: Bypassed for trackpad scroll jumping
              smoother.scrollTo(".collaborateSec", {
                offset: colloffsetValue,
              });
            }
          },
        });
      }
      // On mobile (< 767.98px), Our Work renders as a compact content-fitted layout without pinSpacing gap
    }

    try {
      if (document.querySelector(".footerArea")) {
        // Move second span text into place
        if (document.querySelector(".footerArea .footerFlowerfront")) {
          gsap.to(".footerFlowerfront", {
            y: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".footerArea",
              start: "top 100%",
              end: "top 90%",
              scrub: 1,
            },
          });
        }

        // footer blur out animation
        if (document.querySelector(".footerArea .footerContentWrapper")) {
          gsap.to(".footerContentWrapper", {
            filter: "blur(0px)",
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".footerContentWrapper",
              start: "top 90%",
              end: "top 80%",
              scrub: 1,
            },
          });
        }

        // footer menu animation
        if (document.querySelector(".footerArea .footerNav li a")) {
          gsap.to(".footerArea .footerNav li a, .socialNav", {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".footerContentWrapper",
              start: "top 85%",
              end: "top 70%",
              scrub: true,
            },
          });
        }
        if (document.querySelector(".footerArea .footerNav li ")) {
          gsap.to(".footerArea .footerNav li ", {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".footerContentWrapper",
              start: "top 85%",
              end: "top 70%",
              scrub: true,
            },
          });
        }
        // downloadCatalogs
        if (document.querySelector(".footerArea .downloadCatalogs")) {
          gsap.to(".downloadCatalogs", {
            x: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".footerContentWrapper",
              start: "top 90%",
              end: "top 80%",
              scrub: true,
            },
          });
        }
        if (document.querySelector(".downloadCatalogs p")) {
          gsap.to(".downloadCatalogs p", {
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".footerContentWrapper",
              start: "top 85%",
              end: "top 70%",
              scrub: true,
            },
          });
        }

        // copyRightText
        if (document.querySelector(".footerArea .copyRightText")) {
          gsap.to(".copyRightText", {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".footerContentWrapper",
              start: "top 85%",
              end: "top 70%",
              scrub: true,
            },
          });
        }

        if (document.querySelector(".footerArea")) {
          gsap.to(".footerArea .container", {
            padding: "0 70px",
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".footerContentWrapper",
              start: "top 90%", // starts later = animates faster
              end: "top 80%", // ends sooner = finishes fast
              scrub: 1.5, // smoother but quicker
            },
          });
        }

        if (document.querySelector(".flogoImg")) {
          gsap.to(".flogoImg", {
            top: "0px",
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".flogoImg",
              start: "top 100%", // starts later = animates faster
              end: "top 90%", // ends sooner = finishes fast
              scrub: 1.5, // smoother but quicker
            },
          });
        }

        // footer img
        if (document.querySelector(".flogoImg")) {
          gsap.to(".flogoImg img", {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".flogoImg",
              start: "top 100%", // starts later = animates faster
              end: "top 98%", // ends sooner = finishes fast
              scrub: true, // smoother but quicker
            },
          });
        }
      }
    } catch (e) {
      console.warn("collaborateSec animation error:", e);
    }

    // ==================
    // about page
    // ==================
    // Animate .videoThumb inside .theLegend

    const aboutOffsetValue = 50; // adjust as needed

    // Let user scroll naturally through pinned .theLegend video zoom without forced jump
    /*
    if (
      document.querySelector(".theLegend") &&
      document.querySelector(".perfume_manufracturer")
    ) {
      ScrollTrigger.create({
        trigger: ".theLegend",
        start: "bottom 90%",
        end: "bottom top",
        onEnter: () => {
          if (smoother) {
            smoother.scrollTo("#perfumeManufracturer", {
              offset: aboutOffsetValue,
            });
          }
        },
      });
    }
    */

    const worldOffsetValue = 50;

    if (
      document.querySelector(".perfume_manufracturer") &&
      document.querySelector(".worldwide")
    ) {
      ScrollTrigger.create({
        trigger: ".perfume_manufracturer",
        start: "bottom 90%",
        end: "bottom top",
        onEnter: () => {
          if (smoother) {
            if (isTrackpad) return; // ADDED: Bypassed for trackpad scroll jumping
            // natural scroll to worldwideID
          }
        },
      });
    }

    // =======================================
    // FRONT GRASS – SLIDE UP ON SCROLL
    // =======================================
    if (
      document.querySelector(".perfume_manufracturer") &&
      document.querySelector(".front_grass")
    ) {
      gsap.fromTo(
        ".front_grass",
        { y: 80 }, // start lower
        {
          y: -120, // slide up
          ease: "none",
          scrollTrigger: {
            trigger: ".perfume_manufracturer",
            start: "top 80%",
            end: "bottom 20%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }

    if (document.querySelector(".theLegend")) {
      const video = document.querySelector(".theLegend .videoThumb video");
      const videoThumb = document.querySelector(".theLegend .videoThumb");
      const legendHeading = document.querySelector(".theLegend h1");
      const legendsec = document.querySelector(".theLegend");
      const treeLeft = document.querySelector(".treepartLeft");
      const treeRight = document.querySelector(".treepartright");

      let hasActivated = false;
      let headingActive = false;
      let treeActive = false;

      const isMob = window.innerWidth < 768;

      // ---------------- Intro animations ----------------
      gsap.from(".legendWrapper", {
        y: isMob ? 30 : 80,
        opacity: 0,
        duration: isMob ? 0.9 : 1.5,
        ease: "power3.out",
      });

      if (!isMob) {
        gsap.from(".videoThumb", {
          y: 80,
          opacity: 0,
          filter: "blur(8px)",
          duration: 1.5,
          ease: "power3.out",
        });
      }

      gsap.from(".treepartLeft img", {
        x: "-100%",
        opacity: 0,
        filter: isMob ? "none" : "blur(8px)",
        duration: isMob ? 0.9 : 1.5,
        ease: "power3.out",
      });

      gsap.from(".treepartright img", {
        x: "100%",
        opacity: 0,
        filter: isMob ? "none" : "blur(8px)",
        duration: isMob ? 0.9 : 1.5,
        ease: "power3.out",
      });

      // ---------------- Initial positions ----------------
      gsap.set([treeLeft, treeRight], { clearProps: "transform" });
      gsap.set([treeLeft, treeRight], { x: 0, top: "62%", yPercent: -50, opacity: 1 });
      gsap.set(videoThumb, { clearProps: "transform" });
      if (isMob) {
        gsap.set(videoThumb, {
          xPercent: -50,
          yPercent: -50,
          y: 0,
          top: "50%",
          left: "50%",
          scale: 0.44,
          borderRadius: 36,
          opacity: 1,
        });
      } else {
        gsap.set(videoThumb, { xPercent: -50, yPercent: -50, top: "62%", left: "50%", scale: 0.48 });
      }
      gsap.set(".legendWrapper", { opacity: 1, y: 0 });

      // ---------------- MASTER TIMELINE ----------------
      let mobileTriggerEl = legendsec;
      if (isMob) {
        legendsec.classList.add("legend-mob-sticky");
        if (!legendsec.parentElement.classList.contains("legend-sticky-track")) {
          const track = document.createElement("div");
          track.className = "legend-sticky-track";
          legendsec.parentNode.insertBefore(track, legendsec);
          track.appendChild(legendsec);
        }
        mobileTriggerEl = legendsec.parentElement;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: isMob ? mobileTriggerEl : ".theLegend",
          start: "top top",
          end: isMob ? "bottom bottom" : "+=125%",
          scrub: true,
          pin: !isMob,
          anticipatePin: isMob ? 0 : 1,
          invalidateOnRefresh: true,
          onLeave: () => {
            if (headerArea) headerArea.classList.remove("nav-transparent");
          },
          onLeaveBack: () => {
            if (headerArea) headerArea.classList.remove("nav-transparent");
          },
          onUpdate: (self) => {
            if (headerArea) {
              if (self.progress >= 0.22 && self.progress < 0.98) {
                headerArea.classList.add("nav-transparent");
              } else {
                headerArea.classList.remove("nav-transparent");
              }
            }
            if (self.progress > 0.1 && !headingActive) {
              headingActive = true;
              legendHeading.classList.add("active");
            } else if (self.progress <= 0.1 && headingActive) {
              headingActive = false;
              legendHeading.classList.remove("active");
            }
            if (self.progress > 0.1 && !treeActive) {
              treeActive = true;
              legendsec.classList.add("move");
            } else if (self.progress <= 0.1 && treeActive) {
              treeActive = false;
              legendsec.classList.remove("move");
            }
            if (!hasActivated) {
              hasActivated = true;
              video.play().catch(() => { });
            }
          },
        },
      });

      if (isMob) {
        // Mobile GPU-only scrub: zero layout reflow, zero bounce
        tl.to(".legendWrapper", { opacity: 0, y: -60, duration: 0.65, ease: "none" }, 0);
        tl.to(treeLeft, { x: "-120vw", opacity: 0, duration: 0.65, ease: "none" }, 0);
        tl.to(treeRight, { x: "120vw", opacity: 0, duration: 0.65, ease: "none" }, 0);
        tl.to(
          videoThumb,
          {
            scale: 1,
            borderRadius: 0,
            duration: 0.75,
            ease: "none",
          },
          0,
        );
        // Brief hold at fullscreen before releasing smoothly into Founder section
        tl.to({}, { duration: 0.25 }, 0.75);
      } else {
        // Phase 1 (first scroll: 0 -> 1): hide heading + slide side images out + zoom video to fullscreen
        tl.to(".legendWrapper", { opacity: 0, y: -90, duration: 1, ease: "power2.out" }, 0);
        tl.to(treeLeft, { x: "-120vw", opacity: 0, duration: 1, ease: "power1.out" }, 0);
        tl.to(treeRight, { x: "120vw", opacity: 0, duration: 1, ease: "power1.out" }, 0);
        tl.to(
          videoThumb,
          {
            scale: 1.08,
            xPercent: -50,
            yPercent: -50,
            top: "50%",
            left: "50%",
            borderRadius: 0,
            duration: 1,
            ease: "power2.out",
          },
          0,
        );
        // Brief hold at fullscreen (~1 scroll) before moving smoothly to Founder section
        tl.to({}, { duration: 0.45 }, 1);
      }

      // ---------------- Exit scale (desktop only; avoids mobile white gap & jump) ----------------
      if (!isMob && window.innerWidth > 991) {
        gsap.to(legendsec, {
          scale: 0.5,
          opacity: 0.8,
          transformOrigin: "center top",
          scrollTrigger: {
            trigger: ".theLegend",
            start: "bottom bottom",
            end: "bottom+=200 top",
            scrub: true,
          },
        });
      }
    }

    // VIDEO CONTROLS (guarded)
    // VIDEO CONTROLS (guarded)
    (function () {
      const video = document.getElementById("legendVideo");
      const wrapper = document.querySelector(".legendvideoWrapper");

      if (!video || !wrapper) return;

      const soundBtn = document.querySelector("#legendsoundBtn i");
      const playPauseBtn = document.querySelector("#legendplaypause i");

      /* ===========================
     PLAY / PAUSE
  =========================== */
      document
        .getElementById("legendplaypause")
        .addEventListener("click", () => {
          if (video.paused) {
            video.play();
          } else {
            video.pause();
          }
        });

      video?.addEventListener("play", () => {
        playPauseBtn.className = "bi bi-pause-fill";
      });

      video?.addEventListener("pause", () => {
        playPauseBtn.className = "bi bi-play-fill";
      });

      /* ===========================
     SOUND TOGGLE
  =========================== */
      document
        .getElementById("legendsoundBtn")
        ?.addEventListener("click", () => {
          video.muted = !video.muted;
          soundBtn.className = video.muted
            ? "bi bi-volume-mute-fill"
            : "bi bi-volume-up-fill";
        });

      /* ===========================
     FULLSCREEN TOGGLE
  =========================== */
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.config({ autoRefreshEvents: "DOMContentLoaded,load" });
      }
      document.addEventListener("fullscreenchange", () => {
        if (window.ScrollSmoother && ScrollSmoother.get()) {
          ScrollSmoother.get().paused(!!document.fullscreenElement);
        }
      });
      const fsBtn = document.getElementById("legendfullscreen");
      if (fsBtn && !fsBtn.dataset.fsBound) {
        fsBtn.dataset.fsBound = "1";
        fsBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          if (document.fullscreenElement || document.webkitFullscreenElement) {
            (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
          } else if (video.requestFullscreen) {
            video.requestFullscreen().catch(() => { });
          } else if (video.webkitRequestFullscreen) {
            video.webkitRequestFullscreen();
          } else if (video.webkitEnterFullscreen) {
            video.webkitEnterFullscreen();
          }
        });
      }
    })();

    (function () {
      const video = document.getElementById("legendVideo");
      const perfumeSection = document.getElementById("perfumeManufracturer");
      const soundIcon = document.querySelector("#legendsoundBtn i");
      const playPauseIcon = document.querySelector("#legendplaypause i");

      if (!video || !perfumeSection) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // STOP VIDEO & SOUND
              video.pause();
              video.muted = true;

              // UPDATE ICONS
              if (soundIcon) {
                soundIcon.className = "bi bi-volume-mute-fill";
              }
              if (playPauseIcon) {
                playPauseIcon.className = "bi bi-play-fill";
              }
            }
          });
        },
        {
          threshold: 0.3, // trigger when 30% visible
        },
      );

      observer.observe(perfumeSection);
    })();

    (function () {
      const video = document.getElementById("legendVideo");
      const perfumeSection = document.getElementById("perfumeManufracturer");
      const soundIcon = document.querySelector("#legendsoundBtn i");
      const playPauseIcon = document.querySelector("#legendplaypause i");

      if (!video || !perfumeSection) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // STOP VIDEO & SOUND
              video.pause();
              video.muted = true;

              // UPDATE ICONS
              if (soundIcon) {
                soundIcon.className = "bi bi-volume-mute-fill";
              }
              if (playPauseIcon) {
                playPauseIcon.className = "bi bi-play-fill";
              }
            }
          });
        },
        {
          threshold: 0.3, // trigger when 30% visible
        },
      );

      observer.observe(perfumeSection);
    })();

    // GIRL ANIMATION
    if (document.querySelector(".perfume_manufracturer")) {
      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".perfume_manufracturer",
          start: "top 85%",
          end: "top 40%",
          scrub: 1.5,
          toggleActions: "play reverse play reverse",
        },
      });

      tl.from(".perfumeGirl", {
        y: 100,
        opacity: 0,
        ease: "power3.out",
        delay: 1,
      });

      tl.from(
        ".perfume_manufracturerContent",
        {
          y: 100,
          opacity: 0,
          ease: "power3.out",
          duration: 1.5,
          delay: 1,
        },
        "-=0.8",
      );

      //
      // 1️⃣ PERFUME SECTION SLIDES UP + FADES
      //
      gsap.to(".perfume_manufracturer", {
        y: 0,
        opacity: 1,
        // filter: "blur(5px)",
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".worldwide",
          start: "top bottom",
          end: "top 75%",
          scrub: 0.6,
        },
      });
    }

    if (document.querySelector(".worldwide")) {
      const tlWorldwide = gsap.timeline({
        scrollTrigger: {
          trigger: ".worldwide",
          start: "top top",
          end: "+=300%",
          scrub: 1.5,
          pin: true,
          pinSpacing: true,
          // markers: true,
        },
      });

      // Overlay fade
      tlWorldwide.to(
        ".worldwide .overlay",
        {
          opacity: 0,
          ease: "power2.out",
        },
        0,
      );

      // Earth scale DOWN → UP (center stays fixed)
      // tlWorldwide.fromTo(
      //   ".rotating-globe-test",
      //   { scale: 0.6 },
      //   { scale: 1, ease: "power2.out" },
      //   0
      // );
      // Globe slides UP → CENTER + scales DOWN
      tlWorldwide.fromTo(
        ".rotating-globe-test",
        {
          y: 750, // 👈 START LOWER (no animation yet)
          scale: 2, // 👈 START BIG
        },
        {
          y: 0, // 👈 CENTER
          scale: 1, // 👈 SCALE DOWN
          ease: "power3.out",
        },
        0,
      );
    }

    // When .country section comes in viewport → earth scale UP + pin again
    if (
      // document.querySelector(".country") &&
      document.querySelector(".worldwide .earth")
    ) {
      // ADD CLASS TO .worldwide WHEN COUNTRY ENTERS
      ScrollTrigger.create({
        trigger: ".country",
        start: "top 110%", // country just entering
        end: "bottom 100%", // inside viewport
        scrub: 1.5,

        onEnter: () => {
          document.querySelector(".worldwide").classList.add("ovrlyactive");
          document.querySelector(".headerArea").classList.remove("white-text"); // remove when overlay active
        },
        onEnterBack: () => {
          document.querySelector(".worldwide").classList.add("ovrlyactive");
          document.querySelector(".headerArea").classList.remove("white-text"); // remove when overlay active
        },
        onLeaveBack: () => {
          document.querySelector(".worldwide").classList.remove("ovrlyactive");
          document.querySelector(".headerArea").classList.add("white-text");
        },
      });
    }
    if (document.querySelector(".worldwide")) {
      // Globe → activates country_hd
      ScrollTrigger.create({
        trigger: ".rotating-globe-test",
        start: "top 90%",
        end: "top bottom",
        scrub: true,

        onEnter: () => {
          document.querySelector(".country_hd").classList.add("active");
        },

        onLeaveBack: () => {
          document.querySelector(".country_hd").classList.remove("active");
        },
      });
    }

    // COUNTRY SLIDER init — safe: wait for Swiper object
    //     try {
    //       if (window.Swiper && document.querySelector(".countrySlider")) {
    //         new Swiper(".countrySlider", {
    //           slidesPerView: 1,
    //           spaceBetween: 0,
    //           speed: 800,
    //           centeredSlides: true,
    //           loop: document.querySelectorAll(".offeringSlider .swiper-slide").length >= 6,
    //           navigation: {
    //             nextEl: ".countrySliderWrapper .swiper-button-next",
    //             prevEl: ".countrySliderWrapper .swiper-button-prev",
    //           },
    //           breakpoints: {
    //             768: {
    //               slidesPerView: 3,
    //               spaceBetween: 3,
    //               centeredSlides: true,
    //             },
    //           },
    //         });

    //         // unblur the slider container when it gets into view
    //         gsap.to(".countrySliderWrapper", {
    //           scale: 1,
    //           filter: "blur(0px)",
    //           ease: "power2.out",
    //           scrollTrigger: {
    //             trigger: ".countrySliderWrapper",
    //             start: "top 70%",
    //             end: "top 20%",
    //             scrub: 1,
    //           },
    //         });

    //         // ScrollTrigger.create({
    //         //   trigger: ".countrySliderWrapper",
    //         //   start: "top 20%",
    //         //   end: "top 20%",
    //         //   scrub: true,

    //         //   onEnter: () => {
    //         //     document.querySelector(".country_hd").classList.add("active");
    //         //   },

    //         //   onLeaveBack: () => {
    //         //     document.querySelector(".country_hd").classList.remove("active");
    //         //   },
    //         // });
    //         // country sec slide up
    //         gsap.to(".country", {
    //           y: -120, // slide up distance
    //           ease: "power2.out",
    //           scrollTrigger: {
    //             trigger: ".country",
    //             start: "top 85%", // when country begins to enter
    //             end: "top 60%", // smooth finish
    //             scrub: 0.8, // smooth scroll-based
    //             // markers: true,
    //           },
    //         });

    //         // When little scroll inside .country → add class + earth slides up
    //         ScrollTrigger.create({
    //           trigger: ".country",
    //           start: "top 30%", // triggers with very small scroll
    //           end: "top 50%",
    //           scrub: 1.5,

    //           onEnter: () => {
    //             document.querySelector(".country").classList.add("timelineactive");
    //           },
    //           onLeaveBack: () => {
    //             document
    //               .querySelector(".country")
    //               .classList.remove("timelineactive");
    //           },
    //         });

    //         ScrollTrigger.create({
    //           trigger: ".country",
    //           start: "top 10%", // triggers with very small scroll
    //           end: "top 80%",
    //           scrub: 1.5,

    //           onEnter: () => {
    //             document
    //               .querySelector(".country")
    //               .classList.add("timelineprogress");
    //           },
    //           onLeaveBack: () => {
    //             document
    //               .querySelector(".country")
    //               .classList.remove("timelineprogress");
    //           },
    //         });

    //         // Earth slide up fully when country starts
    //         gsap.to(".worldwide .earth", {
    //           y: "-135%", // move earth fully upward
    //           scale: 0.6,
    //           ease: "power2.out",
    //           scrollTrigger: {
    //             trigger: ".country",
    //             start: "top 95%", // tiny scroll activates it
    //             end: "top 40%",
    //             scrub: 1,
    //             // markers: true,
    //           },
    //         });

    //         gsap.to(".countryScaleWrap", {
    //           y: -200,
    //           scale: 0.7,
    //           filter: "blur(3px)",
    //           force3D: true,
    //           ease: "power2.out",
    //           scrollTrigger: {
    //             trigger: ".vision_mission",
    //             start: "top 80%",
    //             end: "top 40%",
    //             scrub: 0.6,
    //           },
    //         });

    //         /* -------------------------------------
    //      VIDEO SECTION – pin on scroll
    // -------------------------------------- */
    //         // PIN VIDEO SECTION LIKE OFFERING PAGE
    //         ScrollTrigger.create({
    //           trigger: ".abt_sec_video",
    //           start: "top top",
    //           end: "bottom bottom",
    //           pin: ".abt_sec_video .CommitmentvideoWrapper",
    //           scrub: 1,
    //           pinSpacing: true,
    //         });

    //         gsap
    //           .timeline({
    //             scrollTrigger: {
    //               trigger: ".footerArea",
    //               start: "top bottom", // footer just touches viewport bottom
    //               end: "top center", // halfway scroll into footer
    //               scrub: 1,
    //             },
    //           })
    //           .to(".abt_sec_video", {
    //             scale: 0.9,
    //             y: -100,
    //             filter: "blur(10px)",
    //             ease: "power2.out",
    //           });
    //       }
    //     } catch (e) {
    //       console.warn("Swiper init error:", e);
    //     }

    // VISION SLIDER init — safe: wait for Swiper object
    try {
      if (window.Swiper && document.querySelector(".visionSlider")) {
        // 1️⃣ Init THUMB slider FIRST
        var thumbsSwiper = new Swiper(".thumbstep", {
          spaceBetween: 10,
          loop: document.querySelectorAll(".offeringSlider .swiper-slide").length >= 6,
          slidesPerView: 4,
          freeMode: true,
          watchSlidesProgress: true,
          slideToClickedSlide: true,
        });

        // 2️⃣ Init MAIN slider
        var mainSwiper = new Swiper(".visionSlider", {
          spaceBetween: 10,
          loop: document.querySelectorAll(".offeringSlider .swiper-slide").length >= 6,
          speed: 800,
          autoplay: {
            delay: 5000,
            disableOnInteraction: false, // keeps autoplay after click/swipe
          },
          navigation: {
            nextEl: ".visionSliderWrapper .swiper-button-next",
            prevEl: ".visionSliderWrapper .swiper-button-prev",
          },
          thumbs: {
            swiper: thumbsSwiper,
          },
        });
        gsap.to(".vision_mission .vision_bg", {
          x: 0,
          // y: 0,
          opacity: 1,
          duration: 0.2, // smoother timing
          ease: "power3.out", // softer easing, smoother than power2
          scrollTrigger: {
            trigger: ".vision_mission",
            start: "top 80%", // starts earlier → smoother transition
            end: "top 40%", // longer scroll distance → smoother
            scrub: 0.6, // smooth but not too slow
          },
        });
        // Guardian heading <p> slide up
        gsap.from(".guardian_hd p", {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".guardian",
            start: "top 40%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      // Guardian slider scale up
      // gsap.to(".book-section", {
      //   scale: 0.9,
      //   // filter: "blur(5px)",
      //   ease: "power2.out",
      //   scrollTrigger: {
      //     trigger: ".book-section",
      //     start: "top 70%",
      //     end: "top 20%",
      //     scrub: 0.6,
      //   },
      // });
      if (document.querySelector(".book-section")) {
        ScrollTrigger.create({
          trigger: ".book-section",
          start: "top 30%",
          end: "top 20%",
          scrub: true,

          onEnter: () => {
            document.querySelector(".guardian_hd").classList.add("active");
          },

          onLeaveBack: () => {
            document.querySelector(".guardian_hd").classList.remove("active");
          },
        });
      }

      if (document.querySelector(".your_vision")) {
        ScrollTrigger.create({
          trigger: ".your_vision",
          start: "top 100%", // when it enters viewport
          onEnter: () =>
            document.querySelector(".your_vision").classList.add("active"),
          onLeaveBack: () =>
            document.querySelector(".your_vision").classList.remove("active"), // optional
        });
        /* -------------------------------------
    //      VIDEO SECTION – pin on scroll
    // -------------------------------------- */
        // PIN VIDEO SECTION LIKE OFFERING PAGE
        if (document.querySelector(".abt_sec_video")) {
          ScrollTrigger.create({
            trigger: ".abt_sec_video",
            start: "top top",
            end: "bottom bottom",
            pin: ".abt_sec_video .CommitmentvideoWrapper",
            scrub: 1,
            pinSpacing: true,
          });
        }
      }

      if (document.querySelector(".abt_sec_video")) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".footerArea",
              start: "top bottom",
              end: "top center",
              scrub: 1,
            },
          })
          .to(".abt_sec_video", {
            scale: 0.9,
            y: -100,
            filter: "blur(10px)",
            ease: "power2.out",
          });
      }
    } catch (e) {
      console.warn("Swiper init error:", e);
    }

    // After all creations, force an initial refresh to get right positions
    safeRefresh();
  } catch (err) {
    console.error("setupAnimations error:", err);
  }
} // end setupAnimations

// -------------------------------
// 7) Call setupAnimations at window.load (ensures images/fonts are loaded)
// -------------------------------
function runSetupAnimations() {
  try {
    setupAnimations();
  } catch (e) {
    console.warn("setupAnimations thrown:", e);
  }
  // Also run one more scheduled refresh after a short delay for safety
  setTimeout(refreshNow, 400);
  setTimeout(refreshNow, 1200);
}
if (document.readyState === "complete") {
  setTimeout(runSetupAnimations, 50);
} else {
  window.addEventListener("load", runSetupAnimations);
}

// -------------------------------
// 8) Keep ScrollTrigger in sync with resizes & content changes
// -------------------------------
// 8a: on resize (ignore mobile address-bar height-only changes during scroll)
let lastViewportWidth = window.innerWidth;
window.addEventListener(
  "resize",
  debounce(() => {
    try {
      const currentWidth = window.innerWidth;
      if (currentWidth <= 991 && currentWidth === lastViewportWidth) {
        return;
      }
      lastViewportWidth = currentWidth;
      if (smoother && typeof smoother.update === "function") smoother.update();
      ScrollTrigger.refresh();
    } catch (e) {
      console.warn("resize handler error:", e);
    }
  }, 150),
);

// 8b: observe page for size/layout changes (desktop only; avoids mobile scroll stutter)
if (window.ResizeObserver && window.innerWidth > 991) {
  const ro = new ResizeObserver(
    debounce(() => {
      try {
        if (smoother && typeof smoother.update === "function")
          smoother.update();
        ScrollTrigger.refresh();
      } catch (e) {
        console.warn("ResizeObserver refresh error:", e);
      }
    }, 120),
  );
  ro.observe(document.documentElement);
}

// 8c: page visibility change (e.g., tab switching)
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    // when tab becomes visible again, refresh positions
    setTimeout(refreshNow, 80);
  }
});

// -------------------------------
// 9) Public API (optional): call refreshNow() from the console if needed
// -------------------------------
window.__siteAnimations = {
  refresh: refreshNow,
  smootherInstance: () => smoother,
  refreshDebounced: safeRefresh,
};

jQuery(document).ready(function ($) {
  $(".explore-lottie").each(function () {
    const el = this;

    const jsonPath = $(el).data("json"); // already full URL
    console.log(jsonPath, "JSON PATH");

    const anim = lottie.loadAnimation({
      container: el,
      renderer: "svg",
      loop: false,
      autoplay: false,
      path: jsonPath,
    });

    $(el)
      .on("mouseenter", function () {
        anim.setDirection(1);
        anim.setSpeed(1.5);
        anim.play();
      })
      .on("mouseleave", function () {
        anim.setDirection(-1);
        anim.setSpeed(1.5);
        anim.play();
      });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const footerItems = document.querySelectorAll(".footerContents");

  footerItems.forEach((item) => {
    const title = item.querySelector("h4");

    title?.addEventListener("click", () => {
      // Run ONLY on mobile
      if (window.innerWidth > 992) return;

      // Close other open sections (optional)
      footerItems.forEach((el) => {
        if (el !== item) {
          el.classList.remove("active");
        }
      });

      // Toggle current
      item.classList.toggle("active");
    });
  });
});

// gsap.matchMedia().add("(max-width: 767px)", () => {

//   const rnd = document.querySelector(".rndsecWrapOuter");
//   const endTrigger = document.querySelector("#fifthText");

//   if (!rnd || !endTrigger) return;

//   ScrollTrigger.create({
//     trigger: rnd,
//     start: "top bottom",          // start pinning as soon as it appears
//     endTrigger: endTrigger,
//     end: "top 50%",               // release when #fifthText hits 50% viewport
//     pin: true,
//     pinSpacing: false,            // keeps layout tight
//     anticipatePin: 1,
//   });

// });

window.history.scrollRestoration = "manual";
window.scrollTo(0, 0);

// COUNTRY DROPDOWN SELECT

document.addEventListener("DOMContentLoaded", () => {
  const selects = document.querySelectorAll(".custom-select");

  selects.forEach((select) => {
    const trigger = select.querySelector(".select-trigger");
    const options = select.querySelectorAll(".select-options li");
    const valueBox = select.querySelector(".selected-value");

    // Toggle dropdown
    trigger?.addEventListener("click", (e) => {
      e.stopPropagation();
      select.classList.toggle("active");
    });

    // Select option
    options.forEach((option) => {
      option?.addEventListener("click", (e) => {
        e.stopPropagation();
        valueBox.textContent = option.textContent;
        select.classList.remove("active");
      });
    });
  });

  // Close on outside click
  document.addEventListener("click", () => {
    document.querySelectorAll(".custom-select").forEach((select) => {
      select.classList.remove("active");
    });
  });
});

//FOR GLOBE

if (document.querySelector(".earthContainer")) {
  const container = document.getElementById("earthContainer");

  /* RENDERER */
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 3.2);

  function resize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  /* LIGHT */
  scene.add(new THREE.AmbientLight(0xfff1d6, 0.45));
  const sun = new THREE.DirectionalLight(0xfff1d6, 1.4);
  sun.position.set(3, 2, 3);
  scene.add(sun);

  /* EARTH */
  const textureLoader = new THREE.TextureLoader();
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1, 64, 64),
    new THREE.MeshPhongMaterial({
      map: textureLoader.load(
        "/assets/images/earth_atmos_2048.jpg",
      ),
      color: 0xc19a6b,
      emissive: 0x967545,
      emissiveIntensity: 0.25,
      shininess: 18,
    }),
  );
  scene.add(earth);

  /* ================================
     DRAG ROTATION (DESKTOP + MOBILE)
  ================================== */
  let dragRotation = 0;
  const baseRotation = -Math.PI * 0.9;
  let dragging = false;
  let lastX = 0;
  let velocity = 0;

  const DRAG_SPEED = window.matchMedia("(pointer: coarse)").matches
    ? 0.008
    : 0.005;

  container.style.touchAction = "none";

  container?.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    velocity = 0;
    container.setPointerCapture(e.pointerId);
  });

  container?.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const delta = (e.clientX - lastX) * DRAG_SPEED;
    dragRotation += delta;
    velocity = delta;
    lastX = e.clientX;
  });

  container?.addEventListener("pointerup", () => (dragging = false));
  container?.addEventListener("pointercancel", () => (dragging = false));

  /* PINS */
  const pins = [];
  const pinSprites = [];
  let PIN_RATIO = 1;

  const pinTexture = textureLoader.load(
    "/assets/images/map-pointer.svg",
    (tex) => {
      PIN_RATIO = tex.image.width / tex.image.height;
      createPins();
    },
  );
  const glowTexture = textureLoader.load("/assets/images/map-pointer.svg");

  function latLonToVector3(lat, lon, r) {
    const phi = ((90 - lat) * Math.PI) / 180;
    const theta = ((lon + 180) * Math.PI) / 180;
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta),
    );
  }

  function addPin(lat, lon, country, code) {
    const group = new THREE.Group();
    group.position.copy(latLonToVector3(lat, lon, 1.08));
    group.lookAt(0, 0, 0);
    group.userData = { country, code };

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xffd27d,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        depthTest: true,
      }),
    );
    glow.scale.set(0.35, 0.35, 1);
    group.add(glow);

    const icon = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: pinTexture,
        transparent: true,
        depthWrite: false,
        depthTest: true,
        toneMapped: false,
      }),
    );
    icon.scale.set(0.18 * PIN_RATIO, 0.18, 1);
    group.add(icon);

    earth.add(group);
    pins.push(group);
    pinSprites.push(icon);
  }

  function createPins() { }

  /* TOOLTIP */
  const tooltip = document.createElement("div");
  Object.assign(tooltip.style, {
    position: "fixed",
    pointerEvents: "none",
    padding: "4px 8px",
    background: "rgba(0,0,0,0.75)",
    color: "#fff",
    borderRadius: "4px",
    fontSize: "15px",
    whiteSpace: "nowrap",
    opacity: 0,
    zIndex: 9999,
    fontFamily: "var(--montserrat)",
  });
  document.body.appendChild(tooltip);

  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  renderer.domElement?.addEventListener("mousemove", (e) => {
    const r = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);

    const visibleSprites = pinSprites.filter((p) => p.parent.visible);
    const hits = raycaster.intersectObjects(visibleSprites, true);

    if (hits.length) {
      const d = hits[0].object.parent.userData;
      tooltip.innerHTML = `<img src="" style="margin-right:6px">${d.country}`;
      tooltip.style.opacity = 1;
      tooltip.style.left = e.clientX + 12 + "px";
      tooltip.style.top = e.clientY + 12 + "px";
      renderer.domElement.style.cursor = "pointer";
    } else {
      tooltip.style.opacity = 0;
      renderer.domElement.style.cursor = "default";
    }
  });

  /* BACK SIDE HIDE */
  const camPos = new THREE.Vector3();
  const pinPos = new THREE.Vector3();
  const earthPos = new THREE.Vector3();

  function updatePinVisibility() {
    camera.getWorldPosition(camPos);
    earth.getWorldPosition(earthPos);

    pins.forEach((pin) => {
      pin.getWorldPosition(pinPos);
      const pinDir = pinPos.clone().sub(earthPos).normalize();
      const camDir = camPos.clone().sub(earthPos).normalize();
      pin.visible = pinDir.dot(camDir) > 0;
    });
  }

  /* LOOP */
  function animate() {
    requestAnimationFrame(animate);

    if (!dragging) velocity *= 0.95;
    dragRotation += velocity;

    earth.rotation.y = baseRotation + dragRotation;
    updatePinVisibility();
    renderer.render(scene, camera);
  }
  animate();
}

// ABOUT OEM VIDEO
const video = document.querySelector(".CommitmentvideoWrapper video");

if (video) {
  const soundBtn = document.querySelector("#abtsoundBtn");
  const playPauseBtn = document.querySelector("#abtplaypause");
  const fullscreenBtn = document.querySelector("#abtfullscreen");

  const soundIcon = document.querySelector("#abtsoundBtn i");
  const playPauseIcon = document.querySelector("#abtplaypause i");
  const fullscreenIcon = document.querySelector("#abtfullscreen i");

  // 🔊 SOUND
  soundBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    video.muted = !video.muted;

    soundIcon.classList.toggle("bi-volume-mute-fill", video.muted);
    soundIcon.classList.toggle("bi-volume-up-fill", !video.muted);
  });

  // ▶️ PLAY / PAUSE
  playPauseBtn?.addEventListener("click", (e) => {
    e.stopPropagation();

    if (video.paused) {
      video.play();
      playPauseIcon.classList.replace("bi-play-fill", "bi-pause");
    } else {
      video.pause();
      playPauseIcon.classList.replace("bi-pause", "bi-play-fill");
    }
  });

  // ⛶ FULLSCREEN
  fullscreenBtn?.addEventListener("click", (e) => {
    e.stopPropagation();

    if (!document.fullscreenElement) {
      video.requestFullscreen();
      fullscreenIcon.classList.replace("bi-fullscreen", "bi-fullscreen-exit");
    } else {
      document.exitFullscreen();
      fullscreenIcon.classList.replace("bi-fullscreen-exit", "bi-fullscreen");
    }
  });
}

// FLIP BOOK SLIDER

var right = document.getElementsByClassName("right");
var si = right.length;
var z = 1;
turnRight();
function turnRight() {
  console.log(si, right.length, "RIGHT CLICK");

  if (si >= 1) {
    si--;
  }
  console.log(si, "SII AFTER RIGHT CLICK");
  // ⛔ STOP when si reaches right.length
  if (si === 0) {
    si++;
    return;
  }
  // var si = right.length;
  right[si].classList.add("flip");
  z++;
  right[si].style.zIndex = z;
}

function turnLeft() {
  console.log(si, right.length, "LEFT CLICK");
  // if (si === right.length) return;
  if (si < right.length) {
    si++;
  }

  // ⛔ STOP when si reaches right.length
  if (si === right.length) {
    si--;
    return;
  }
  // var si = right.length;
  right[si - 1].className = "right";
  setTimeout(function () {
    right[si - 1].style.zIndex = "auto";
  }, 350);
}

// Onload Top

window.history.scrollRestoration = "manual";
window.scrollTo(0, 0);

// ourWork3Step: 1) Our Work heading -> 2) Images -> 3) Text slides up
(function () {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  const rndSec = document.querySelector(".reserchDevelopment");
  if (!rndSec) return;

  const titleEl = rndSec.querySelector(".our-work-title, .sectionTitle h2, h2");
  const imgWrap = rndSec.querySelector(".rndsecWrapOuter");
  const paraEl = rndSec.querySelector(".textscrollsecPara");

  if (titleEl) {
    gsap.from(titleEl, {
      scrollTrigger: { trigger: rndSec, start: "top 80%" },
      y: 40,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
    });
  }
  if (imgWrap && window.innerWidth >= 768) {
    gsap.from(imgWrap, {
      scrollTrigger: { trigger: imgWrap, start: "top 75%" },
      scale: 0.9,
      opacity: 0,
      duration: 0.85,
      ease: "power2.out",
    });
  }
  if (window.innerWidth < 768) {
    rndSec.querySelectorAll(".rndsecWrap img").forEach((img) => {
      gsap.from(img, {
        scrollTrigger: { trigger: img, start: "top 88%" },
        y: 28,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
      });
    });
  }
  if (paraEl && window.innerWidth > 767.98) {
    gsap.from(paraEl, {
      scrollTrigger: { trigger: paraEl, start: "top 75%" },
      y: 70,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    });
  }
})();
