document.querySelectorAll(".fragnance_list ul li a").forEach((el) => {
  el.addEventListener("click", (e) => e.preventDefault());
});

// enquiry now custom modal
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( () => {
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

modal1?.addEventListener("wheel", function (e) {
  e.stopPropagation(); // prevent outer scroll from hijacking
});

const openBtn = document.getElementById("openModal");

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

(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( () => {
  const footerItems = document.querySelectorAll(".footerContents");

  footerItems.forEach((item) => {
    const title = item.querySelector("h4");

    title?.addEventListener("click", () => {
      // Run ONLY on mobile
      if (window.innerWidth > 767) return;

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

$(".fragnance_list li.inner_fragnance").on("click", function (e) {
  e.preventDefault();
  e.stopPropagation(); // avoid bubbling issues

  const liParent = $(this);
  const submenu = liParent.find("> .inner_fragnance_list");

  // Hide all other submenus
  $(".fragnance_list li.inner_fragnance")
    .not(liParent)
    .removeClass("show")
    .find(".inner_fragnance_list")
    .removeClass("show");

  // Toggle the clicked submenu
  liParent.toggleClass("show");
  submenu.toggleClass("show");
});

// ==========================================================
// custom.js — Full Version (with Key Section Animations Integrated)
// Purpose: This script handles all scroll-based storytelling,
// smooth scrolling, pinned backgrounds, hero transitions,
// and section animations across the website using GSAP.
// ==========================================================

// ----------------------------------------------------------
// 1) Utility: debounce()
// ----------------------------------------------------------
// Debounce prevents certain functions (like resize/refresh)
// from firing too frequently, improving performance.
function debounce(fn, wait = 100) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

// ----------------------------------------------------------
// 2) Register GSAP Plugins
// ----------------------------------------------------------
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);
ScrollTrigger.defaults({ anticipatePin: 1 }); // smoother pin transitions

// ----------------------------------------------------------
// 3) References to DOM Elements
// ----------------------------------------------------------
const page = document.getElementById("page");
const loader = document.querySelector(".loader");
const animationContainer = document.querySelector(".animation-container");
const herobanner = document.querySelector(".herobanner");
const headerArea = document.querySelector(".headerArea");
const imagesFrames = document.querySelectorAll(".frame-image");

// ----------------------------------------------------------
// 4) Create ScrollSmoother
// ----------------------------------------------------------
// Purpose: Adds smooth scrolling with momentum feel.

// ----------------------------------------------------------
// FIXED ScrollSmoother (Trackpad Friendly)
// ----------------------------------------------------------

const mm = gsap.matchMedia();
let smoother = null;

// ---------- DESKTOP ----------
mm.add("(min-width: 768px)", () => {
  console.log("Desktop: ScrollSmoother ON");

  try {
    smoother = ScrollSmoother.create({
      smooth: 0.8, // control scroll speed
      smoothTouch: 0.1, // better mobile behaviour
      effects: true,
      normalizeScroll: true,
    });
  } catch (err) {
    console.warn("ScrollSmoother failed:", err);
  }

  // cleanup when leaving desktop
  return () => {
    if (smoother) {
      smoother.kill();
      smoother = null;
    }
  };
});

// ----------------------------------------------------------
// 5) Safe ScrollTrigger Refresh
// ----------------------------------------------------------
// Ensures GSAP/ScrollTrigger refresh correctly after
// layout shifts, image loads, etc.
const safeRefresh = debounce(() => {
  try {
    if (smoother && typeof smoother.update === "function") smoother.update();
    ScrollTrigger.refresh();
    if (smoother && typeof smoother.update === "function") {
      setTimeout(() => smoother.update(), 50);
    }
  } catch (e) {
    console.warn("safeRefresh error:", e);
  }
}, 120);

function refreshNow() {
  safeRefresh();
}

// ----------------------------------------------------------
// 6) Loader Animation
// ----------------------------------------------------------
// Purpose: Animate through .frame-image frames while loading,
// then fade out loader and reveal hero banner.
(function loaderFlow() {
  if (!animationContainer || !imagesFrames.length) return;
  if (loader) document.body.style.overflow = "hidden";

  let currentImageIndex = 0;
  const totalImages = imagesFrames.length;
  let imageInterval;

  function switchImage() {
    currentImageIndex++;
    if (currentImageIndex < totalImages) {
      imagesFrames[currentImageIndex].classList.add("active");
    } else {
      clearInterval(imageInterval);
      setTimeout(() => {
        animationContainer.classList.add("hide");
        imagesFrames[totalImages - 1].classList.add("zoom-out");
      }, 200);

      setTimeout(() => {
        if (herobanner) herobanner.classList.add("show");
        if (loader) document.body.style.overflow = "auto";
        safeRefresh();
      }, 1200);
    }
  }

  setTimeout(() => {
    imageInterval = setInterval(switchImage, 500);
  }, 500);

  (function(fn){ if(document.readyState==="complete"){setTimeout(fn,50);} else {window.addEventListener("load",fn);} })( () => {
    setTimeout(() => headerArea?.classList.add("show"), 4000);
  });
})();

// ----------------------------------------------------------
// 7) Core Animations — setupAnimations()
// ----------------------------------------------------------
// Purpose: Initializes all major GSAP scroll-based effects
// across sections once page load is complete.
function setupAnimations() {
  try {
    // initSmoother();

    // Hero Banner zoom + blur
    if (document.querySelector(".herobanner img")) {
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

    // Pin Background for Section
    if (
      document.querySelector(".sectionWrapper") &&
      document.querySelector(".sectionbg")
    ) {
      ScrollTrigger.create({
        trigger: ".sectionWrapper",
        start: "top top",
        end: "bottom bottom",
        pin: ".sectionbg",
        pinSpacing: false,
      });
    }

    // Header Color Change (Offering Section)
    if (document.querySelector(".offeringsec") && headerArea) {
      ScrollTrigger.create({
        trigger: ".offeringsec",
        start: "top 0%",
        end: "bottom top",
        onEnter: () => headerArea.classList.add("white-text", "move-in"),
        onLeave: () => headerArea.classList.remove("white-text"),
        onEnterBack: () => headerArea.classList.add("white-text", "move-in"),
        onLeaveBack: () => headerArea.classList.remove("white-text", "move-in"),
      });
    }

    // Section Scale & Blur
    if (document.querySelector(".sectionWrapper")) {
      gsap.to(".sectionWrapper", {
        scale: 0.5,
        filter: "blur(8px)",
        ease: "none",
        scrollTrigger: {
          trigger: ".sectionWrapper",
          start: "bottom 50%",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Text Blur Reveal Animation
    const h6Elements = document.querySelectorAll(
      ".offeringsec .sectionTitle h6.blurtext",
    );
    h6Elements.forEach((h6) => {
      const nodes = Array.from(h6.childNodes);
      h6.innerHTML = "";
      nodes.forEach((node) => {
        if (node.nodeName === "BR")
          h6.appendChild(document.createElement("br"));
        else if (node.nodeType === 3) {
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
          start: "top 80%",
          end: "top 30%",
          scrub: true,
        },
      });
    });

    // Section Title Scale Logic
    if (document.querySelector(".offeringsec .sectionTitle")) {
      gsap.to(".offeringsec .sectionTitle", {
        scrollTrigger: {
          trigger: ".offeringsec .sectionTitle",
          start: "top 90%",
          end: "top 0%",
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            let scaleValue;
            if (progress < 0.111)
              scaleValue = gsap.utils.mapRange(0, 0.111, 1.5, 1, progress);
            else if (progress <= 0.444) scaleValue = 1;
            else scaleValue = gsap.utils.mapRange(0.444, 1, 1, 0.7, progress);
            gsap.set(".offeringsec .sectionTitle", { scale: scaleValue });
          },
        },
      });
    }

    // Offering Slider Initialization
    if (window.Swiper && document.querySelector(".offeringSlider")) {
      new Swiper(".offeringSlider", {
        slidesPerView: 1,
        spaceBetween: 0,
        speed: 800,
        centeredSlides: true,
        loop: true,
        navigation: {
          nextEl: ".offeringSliderWrapper .swiper-button-next",
          prevEl: ".offeringSliderWrapper .swiper-button-prev",
        },
        breakpoints: {
          768: { slidesPerView: 3, spaceBetween: 3, centeredSlides: true },
        },
      });
      gsap.to(".offeringSliderWrapper", {
        scale: 1,
        filter: "blur(0px)",
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".offeringSliderWrapper",
          start: "top 100%",
          end: "top 20%",
          scrub: true,
        },
      });
    }

    // R&D Section + Video Controls handled below...
    safeRefresh();
  } catch (err) {
    console.error("setupAnimations error:", err);
  }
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
        start: "top 75%",
        end: "top 30%",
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

    if (
      document.querySelector(".collaborateSec") &&
      document.querySelector(".pinned_tab")
    ) {
      ScrollTrigger.create({
        trigger: ".collaborateSec",
        start: "top 80%",
        end: "bottom top",

        onEnter: () => {
          gsap.to(".pinned_tab", {
            opacity: 0,
            visibility: "hidden",
            duration: 0.5,
          });
        },

        onLeaveBack: () => {
          gsap.to(".pinned_tab", {
            opacity: 1,
            visibility: "visible",
            duration: 0.5,
          });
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
        smoother.scrollTo(scrollY, {
          duration: 1.2, // 👈 smoothness control
          ease: "power2.out", // 👈 easing
        });
      }
    },
  });
}

const colloffsetValue = 30;
if (document.querySelector(".reserchDevelopment")) {
  ScrollTrigger.create({
    trigger: ".reserchDevelopment",
    start: "bottom 90%",
    end: "bottom top",
    onEnter: () => {
      gsap.to(window, {
        duration: 1,
        scrollTo: {
          y: ".collaborateSec",
          offsetY: colloffsetValue,
        },
        ease: "power2.out",
      });
    },
  });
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
    if (document.querySelector(".footerArea .downloadCatalogs")) {
      gsap.to(".downloadCatalogs p span", {
        y: "0px",
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footerContentWrapper",
          start: "top 90%",
          end: "top 80%",
          scrub: true,
        },
      });
    }
    if (document.querySelector(".footerArea .downloadCatalogs")) {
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
// OFFER PAGE ANIMATION CODE
// ----------------------------------------------------------
// 8) Key Section Animations
// ----------------------------------------------------------
// Auto scroll jump from HERO → OFFERING section

const offsetValue = 50; // adjust as needed

if (
  document.querySelector(".key_sec") &&
  document.querySelector(".fragnance_sec")
) {
  // Auto scroll using ScrollTrigger
  ScrollTrigger.create({
    trigger: ".key_sec",
    start: "bottom 98%",
    end: "bottom top",
    onEnter: () => {
      gsap.to(window, {
        // duration: 0.6,
        scrollTo: {
          y: "#fragnancesecId",
          offsetY: offsetValue,
        },
        ease: "power2.out",
      });
    },
  });
}

if (window.innerWidth > 992 && document.querySelector(".key_sec")) {
  const offsetValue = 50;

  ScrollTrigger.create({
    trigger: ".key_sec",
    start: "bottom 98%",
    once: true, // 🔥 VERY IMPORTANT
    onEnter: () => {
      gsap.to(window, {
        scrollTo: {
          y: "#fragnancesecId",
          offsetY: offsetValue,
        },
        ease: "power2.out",
      });
    },
  });
}

// Purpose: Animate hero text + fragrance sections on scroll
function setupKeySectionAnimations() {
  try {
    if (!document.querySelector(".key_head")) return;

    gsap.from(".key_head", {
      y: 80,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
    });
    gsap.from(".key_head h1", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      delay: 0.2,
      ease: "power3.out",
    });
    gsap.from(".key_head p", {
      y: 40,
      opacity: 0,
      duration: 1.2,
      delay: 0.6,
      ease: "power3.out",
    });

    // Leaves animation
    gsap.from(".left_offer_leaf", {
      x: -200,
      opacity: 0,
      duration: 1.5,
      ease: "power2.out",
    });
    gsap.from(".right_offer_leaf", {
      x: 200,
      opacity: 0,
      duration: 1.5,
      ease: "power2.out",
    });

    // Fade + scale key section out while scrolling
    if (document.querySelector(".key_sec")) {
      gsap.to(".key_sec", {
        opacity: 0,
        scale: 1.2,
        filter: "blur(12px)",
        ease: "none",
        scrollTrigger: {
          trigger: ".key_sec",
          start: "top top",
          end: "bottom center",
          scrub: true,
        },
      });
    }

    // Pin fragrance tab
    if (document.querySelector(".fragnance_sec")) {
      ScrollTrigger.create({
        trigger: ".fragnance_sec",
        start: "top top",
        end: "bottom top",
        pin: ".pinned_tab",
        pinSpacing: false,
      });
    }
  } catch (err) {
    console.warn("key section animation error:", err);
  }
}

if (document.querySelector(".first_fragnance_sec")) {
  const sections = [
    ".first_fragnance_sec",
    ".second_fragnance_sec",
    ".third_fragnance_sec",
    ".four_fragnance_sec",
  ];

  const tabs = gsap.utils.toArray(".pinned_tab li");

  // Loop for each section
  sections.forEach((sec, i) => {
    ScrollTrigger.create({
      trigger: sec,
      // start: "top 110%",
      // end: "bottom 90%",

      start: "top center",
      end: "bottom center",

      onEnter: () => {
        tabs.forEach((li) => li.classList.remove("activemenu"));
        tabs[i].classList.add("activemenu");
      },

      onEnterBack: () => {
        tabs.forEach((li) => li.classList.remove("activemenu"));
        tabs[i].classList.add("activemenu");
      },
    });
  });
}

// ----------------------------------------------------------
// 9) Fragrance Section Animations
// ----------------------------------------------------------

// First Fragrance section

if (document.querySelector(".fine_fragnance_one")) {
  gsap.to(".fine_fragnance_one", {
    scale: 0.5,
    scaleY: 0.6,
    filter: "blur(5px)", // 👈 blur goes here
    ease: "none",
    scrollTrigger: {
      trigger: ".fine_fragnance_one",
      start: "bottom 90%",
      end: "bottom top",
      scrub: 1.2,
    },
  });
}

if (document.querySelector(".first_fragnance_sec")) {
  ScrollTrigger.create({
    trigger: ".first_fragnance_sec",
    start: "top top",
    endTrigger: ".fine_fragnance_two",
    end: "top top",
    pin: ".nature_bg_one",
    pinSpacing: false,
    markers: false,
  });
}

if (document.querySelector(".nature_bg_one")) {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".fine_fragnance_one",
        start: "bottom 100%",
        endTrigger: ".fine_fragnance_two",
        end: "top center",
        scrub: 1.4,
        filter: "blur(10px)",
      },
    })

    // Step 1 — scale down from 1.2 to 1
    .to(".nature_bg_one", {
      scale: 1,
      filter: "blur(0px)",
      ease: "none",
    })

    // Step 2 — HOLD at scale 1 (scroll delay)
    .to(
      {},
      {
        duration: 0.5, // ← change this to increase the hold
      },
    )

    // Step 3 — scale up to 1.4
    .to(".nature_bg_one", {
      scale: 1.35,
      filter: "blur(2px)",
      ease: "none",
    });
}

// Second Fragrance section

if (document.querySelector(".fine_fragnance_two")) {
  // FORCE initial state ONCE
  gsap.set(".fine_fragnance_two", {
    scale: 0.5,
    filter: "blur(5px)",
    transformOrigin: "center center",
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".fine_fragnance_two",
      start: "top 100%",
      end: "bottom top",
      scrub: 1.2,
      invalidateOnRefresh: true, // IMPORTANT
      // markers: true
    },
  });

  // SCALE UP (ENTER)
  tl.to(".fine_fragnance_two", {
    scale: 1,
    filter: "blur(0px)",
    ease: "power2.out",
  });

  // SCALE DOWN (EXIT)
  tl.to(".fine_fragnance_two", {
    scale: 0.5,
    filter: "blur(5px)",
    ease: "power1.in",
  });
}

if (document.querySelector(".second_fragnance_sec")) {
  ScrollTrigger.create({
    trigger: ".second_fragnance_sec",
    start: "top top",
    endTrigger: ".fine_fragnance_three",
    end: "top top",
    pin: ".nature_bg_two",
    pinSpacing: false,
    markers: false,

    onEnter: () => {
      gsap.to(".nature_bg_two", {
        opacity: 1,
        duration: 0.1,
        ease: "power2.out",
      });
    },

    onLeaveBack: () => {
      gsap.to(".nature_bg_two", {
        opacity: 0,
        duration: 0.1,
        ease: "power2.out",
      });
    },
  });
}

if (document.querySelector(".nature_bg_two")) {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".fine_fragnance_two",
        start: "bottom 100%",
        endTrigger: ".fine_fragnance_three",
        end: "top center",
        scrub: 1.4,
      },
    })

    // Step 1 — scale from initial 1.2 → 1
    .to(".nature_bg_two", {
      scale: 1,
      filter: "blur(0px)",
      ease: "none",
    })

    // Step 2 — HOLD at scale 1
    .to(
      {},
      {
        duration: 0.5, // ← adjust hold time (scroll delay)
      },
    )

    // Step 3 — scale 1 → 1.4
    .to(".nature_bg_two", {
      scale: 1.35,
      filter: "blur(2px)",
      ease: "none",
    });
}

// Third Fragrance section

if (document.querySelector(".fine_fragnance_three")) {
  // Set initial state (IMPORTANT)
  gsap.set(".fine_fragnance_three", {
    scale: 0.5,
    filter: "blur(5px)",
    transformOrigin: "center center",
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".fine_fragnance_three",
      start: "top 100%",
      end: "bottom top",
      scrub: 1.2,
      invalidateOnRefresh: true,
      // markers: true
    },
  });

  // ENTER — scale UP + clear
  tl.to(".fine_fragnance_three", {
    scale: 1,
    filter: "blur(0px)",
    ease: "power2.out",
  });

  // EXIT — scale DOWN + blur
  tl.to(".fine_fragnance_three", {
    scale: 0.5,
    filter: "blur(5px)",
    ease: "none",
  });
}

// replace existing third section pin block with this
// if (document.querySelector(".third_fragnance_sec")) {
//   ScrollTrigger.create({
//     trigger: ".third_fragnance_sec",
//     start: "top top",
//     endTrigger: ".third_fragnance_sec",
//     end: "bottom top",
//     pin: ".nature_bg_three",
//     pinSpacing: false,
//     markers: false,
//   });
// }

if (document.querySelector(".third_fragnance_sec")) {
  ScrollTrigger.create({
    trigger: ".third_fragnance_sec",
    start: "top top",
    endTrigger: ".third_fragnance_sec",
    end: "bottom top",
    pin: ".nature_bg_three",
    pinSpacing: false,
    markers: false,

    onEnter: () => {
      gsap.to(".nature_bg_three", {
        opacity: 1,
        duration: 0,
        ease: "power2.out",
      });
    },

    onLeaveBack: () => {
      gsap.to(".nature_bg_three", {
        opacity: 0,
        duration: 0,
        ease: "power2.out",
      });
    },
  });
}

if (document.querySelector(".nature_bg_three")) {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".fine_fragnance_three",
        start: "bottom 100%",
        endTrigger: ".fine_fragnance_four",
        end: "top center",
        scrub: 1.4,
      },
    })

    // Step 1 — scale 1 (remove blur)
    .to(".nature_bg_three", {
      scale: 1,
      filter: "blur(0px)",
      ease: "none",
    })

    // Step 2 — HOLD at scale 1 (scroll delay)
    .to(
      {},
      {
        duration: 0.5, // adjust hold time
      },
    )

    // Step 3 — scale up to 1.4 + blur
    .to(".nature_bg_three", {
      scale: 1.35,
      filter: "blur(3px)",
      ease: "none",
    });
}

// Four Fragrance section

// if (document.querySelector(".fine_fragnance_four")) {
//   gsap.to(".fine_fragnance_four", {
//     scale: 1,
//     // filter: "blur(2px)",
//     ease: "none",
//     scrollTrigger: {
//       trigger: ".fine_fragnance_four",
//       start: "bottom 110%",
//       end: "bottom top",
//       scrub: true,
//     },
//   });
// }

// ------------------------------
// 2nd Fragrance Section Animation
// Smooth scale down → scale up → scale down
// ------------------------------
if (document.querySelector(".second_fragnance_sec")) {
  // INITIAL SETUP
  gsap.set(".fine_fragnance_two", {
    scale: 0.8,
    willChange: "transform",
  });

  // MAIN TIMELINE
  let tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".second_fragnance_sec",
      start: "top 120%", // longer scroll → smoother motion
      end: "bottom -20%", // extended end → slow movement
      scrub: 2.2, // scroll smoothing
      markers: false,
    },
  });

  // --------------------------------
  // 1) START SCALE (SMALL)
  // --------------------------------
  tl2.to(
    ".fine_fragnance_two",
    {
      scale: 0.8,
      ease: "power2.out",
    },
    0,
  );

  tl2.to(
    ".nature_bg_two",
    {
      scale: 1,
      ease: "power2.out",
    },
    0,
  );

  // --------------------------------
  // 2) SCALE UP SMOOTHLY
  // --------------------------------
  tl2.to(".fine_fragnance_two", {
    scale: 1, // full size → no gap
    ease: "power2.out",
  });

  tl2.to(
    ".nature_bg_two",
    {
      scale: 1,
      ease: "power2.out",
    },
    "<",
  );

  // --------------------------------
  // 3) HOLD WHEN FULLY SCALED
  // --------------------------------
  tl2.to(
    {},
    {
      duration: 5, // ← hold time (exact like you asked)
    },
  );
}

// ------------------------------
// 3rd Fragrance Section Animation
// Smooth scale down → scale up → scale down
// ------------------------------

if (document.querySelector(".third_fragnance_sec")) {
  gsap.set(".fine_fragnance_three", {
    scale: 0.5,
    willChange: "transform",
  });

  gsap.set(".nature_bg_three", {
    scale: 1.2,
    willChange: "transform",
  });

  let tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".third_fragnance_sec",
      start: "top 120%",
      end: "bottom -20%",
      scrub: 2.2, // ← smoother scrolling animation
      markers: false,
    },
  });

  // SCALE DOWN (beginning)
  tl3.to(
    ".fine_fragnance_three",
    {
      scale: 0.5,
      ease: "power2.out", // ← smooth easing
    },
    0,
  );

  tl3.to(
    ".nature_bg_three",
    {
      scale: 1,
      ease: "power2.out",
    },
    0,
  );

  // SCALE UP SLOW + SMOOTH
  tl3.to(".fine_fragnance_three", {
    scale: 1,
    ease: "power2.out",
  });

  tl3.to(
    ".nature_bg_three",
    {
      scale: 1,
      ease: "power2.out",
    },
    "<",
  );

  // HOLD (scroll pause)
  tl3.to({}, { duration: 5 });

  // EXIT SCALE DOWN
  // tl3.to(".fine_fragnance_three", {
  //   scale: 0.75,
  //   ease: "power2.out",
  // });
}

// ===============================================
// 4th Fragrance Section — Exit Blur + Slide Up
// ===============================================
if (document.querySelector(".fine_fragnance_four")) {
  gsap.fromTo(
    ".fine_fragnance_four",
    {
      filter: "blur(12px)", // 👉 fully blurred at bottom
    },
    {
      filter: "blur(0px)", // 👉 clear when section is fully visible
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".fine_fragnance_four",
        start: "top 95%", // enters from bottom
        end: "top 50%", // becomes clear
        scrub: true,
      },
    },
  );
  gsap.set(".fine_fragnance_four", {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    willChange: "transform, opacity, filter",
  });

  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".collaborateSec",
        start: "top bottom", // triggers smoothly when entering
        end: "top center", // fade-out happens across this range
        scrub: 0.3, // ← THIS FIXES THE JERK
        immediateRender: false, // ← PREVENTS POP/JUMP AT START
      },
    })
    .to(".fine_fragnance_four", {
      // opacity: 0,
      scale: 0.8,
      y: -120,
      filter: "blur(12px)",
      ease: "power2.out",
    });
}

// ===============================================
// QUALITY PAGE BANNER ANIMATION
// ===============================================

// ADD white on load
if (document.querySelector(".quality_sec")) {
  document.querySelector(".headerArea").classList.add("white-text");
  ScrollTrigger.create({
    trigger: document.body,
    start: "top+=50 top",
    toggleClass: {
      targets: ".headerArea",
      className: "scrolled-header",
    },
    onLeaveBack: () => {
      // ensure white-text restores cleanly
      const header = document.querySelector(".headerArea");
      header.classList.add("white-text");
    },
    onEnter: () => {
      const header = document.querySelector(".headerArea");
      header.classList.remove("white-text");
    },
  });
}

// if (document.querySelector(".key_sec")) {
//   document.querySelector(".headerArea").classList.add("scrolled-header");
// }

// USE ScrollTrigger BUILT-IN CLASS TOGGLE

if (document.querySelector(".quality_sec")) {
  ScrollTrigger.create({
    trigger: ".quality_sec",
    start: "top top",
    end: "+=10", // larger buffer zone

    onEnter: () => {
      document.querySelector(".quality_sec").classList.add("active");
    },

    onLeaveBack: () => {
      // remove only when the user really scrolled up past the buffer
      document.querySelector(".quality_sec").classList.remove("active");
    },
  });
}
if (document.querySelector(".quality_sec")) {
  ScrollTrigger.create({
    trigger: ".quality_sec",
    start: "top top",
    end: "top -20%", // buffer zone (scroll up 20% above)

    onEnter: () => {
      document.querySelector(".quality_sec").classList.add("beforeWrap");
    },

    onLeaveBack: () => {
      document.querySelector(".quality_sec").classList.remove("beforeWrap");
    },
  });
}

// MAIN TIMELINE
if (document.querySelector(".quality_sec")) {
  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".quality_sec",
      start: "top top",
      end: "+=100px", // speed of animation (adjust small/big)
      scrub: 0.2, // smooth
      pin: true,
    },
  });
}

// IMAGE → smooth scale + move up (NO JERK)
// tl.to(
//   ".quality_sec img.quality_img",
//   {
//     y: -250,
//     transformOrigin: "center top",
//     ease: "none",
//   },
//   0
// );

// STEP 2 → Paragraph animation
// tl.to(".quality_banner_cont", {
//   opacity: 1,
//   y: 0,
//   visibility: "visible",
//   ease: "none",
//   duration: 1,
// });

// Quality Page policysec animation
if (document.querySelector(".policy_bg")) {
  gsap.to(".policy_bg", {
    // scale: 0.5,
    // filter: "blur(5px)",
    ease: "none",
    scrollTrigger: {
      trigger: ".policy_bg",
      start: "bottom 80%",
      end: "bottom top",
      scrub: true,
    },
  });
}

// Quality Page productsec animation
if (document.querySelector(".product_bg")) {
  gsap.to(".product_bg", {
    scale: 0.5,
    filter: "blur(5px)",
    ease: "none",
    scrollTrigger: {
      trigger: ".product_bg",
      start: "bottom 80%",
      end: "bottom top",
      scrub: true,
    },
  });
}

// if (document.querySelector(".policy_bg")) {
//   gsap.to(".policy_bg", {
//     scale: 0.9, // 👈 overall scale down
//     scaleX: 0.96, // 👈 slight horizontal squeeze
//     scaleY: 0.92, // 👈 vertical squeeze (stronger)
//     filter: "blur(5px)",
//     ease: "none",
//     scrollTrigger: {
//       trigger: ".policy_bg",
//       start: "bottom 90%",
//       end: "bottom top",
//       scrub: 1.2,
//     },
//   });
// }

// Pin the block exactly like the offering page animation
if (document.querySelector(".magic_cont")) {
  gsap.to(".magic_cont", {
    scale: 1,
    ease: "none",
    scrollTrigger: {
      trigger: ".magic_cont",
      start: "top 20%",
      end: "bottom top",
      scrub: 0.6,
      pin: true,
      anticipatePin: 1,
    },
  });
}

if (document.querySelector(".policy_bg")) {
  gsap.fromTo(
    ".policy_bg",
    {
      scale: 0.5,
    },
    {
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".policy_bg",
        start: "top 85%",
        end: "top 30%",
        scrub: 1.2,

        onEnter: () => {
          gsap.to(".garden", {
            opacity: 1, // show image
            duration: 0.4,
            ease: "power2.out",
          });
        },

        onLeave: () => {
          gsap.to(".garden", {
            opacity: 0, // hide image when leaving viewport
            duration: 0.3,
            ease: "power2.in",
          });
        },

        onEnterBack: () => {
          gsap.to(".garden", {
            opacity: 1, // show again when scrolling back
            duration: 0.4,
            ease: "power2.out",
          });
        },

        onLeaveBack: () => {
          gsap.to(".garden", {
            opacity: 1, // hide when scrolling up past it
            duration: 0.3,
            ease: "power2.in",
          });
        },

        // markers: true
      },
    },
  );
}

if (document.querySelector(".product_ensure")) {
  ScrollTrigger.create({
    trigger: ".product_ensure",
    start: "top top",
    end: "bottom top",
    pin: ".garden",
    pinSpacing: false,
    markers: false,
  });
}

if (document.querySelector(".garden")) {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".product_ensure",
        start: "top top",
        endTrigger: ".policy_bg",
        end: "top center",
        scrub: 1.4,
        filter: "blur(10px)",
      },
    })

    // Step 1 — scale down from 1.2 to 1
    .to(".garden", {
      scale: 1,
      filter: "blur(0px)",
      ease: "none",
    })

    // Step 2 — HOLD at scale 1 (scroll delay)
    .to(
      {},
      {
        duration: 0.5, // ← change this to increase the hold
      },
    )

    // Step 3 — scale up to 1.4
    .to(".garden", {
      scale: 1.35,
      filter: "blur(2px)",
      ease: "none",
    });
}

if (document.querySelector(".policy_bg")) {
  ScrollTrigger.create({
    trigger: ".policy_bg",
    start: "top top",
    end: "bottom top",

    onEnter: () => {
      gsap.to(".magic_cont", {
        opacity: 1,
        duration: 0.2,
        ease: "power2.out",
      });
    },

    onLeaveBack: () => {
      gsap.to(".magic_cont", {
        opacity: 0,
        duration: 0.2,
        ease: "power2.out",
      });
    },
  });

  // blur animation
  // gsap.fromTo(
  //   ".policy_bg",
  //   { filter: "blur(2px)" },
  //   {
  //     filter: "blur(0px)",
  //     ease: "power2.out",
  //     scrollTrigger: {
  //       trigger: ".policy_bg",
  //       start: "top 95%",
  //       end: "bottom top",
  //       scrub: 1.2,
  //     },
  //   }
  // );
}

// ----------------------------------------------------------
// 10) Init All Animations on Page Load
// ----------------------------------------------------------
(function(fn){ if(document.readyState==="complete"){setTimeout(fn,50);} else {window.addEventListener("load",fn);} })( () => {
  try {
    setupAnimations();
    setupKeySectionAnimations();
  } catch (e) {
    console.warn("setupAnimations thrown:", e);
  }
  setTimeout(refreshNow, 400);
  setTimeout(refreshNow, 1200);
});

// ----------------------------------------------------------
// 11) Sync ScrollTrigger on Resize
// ----------------------------------------------------------
window.addEventListener(
  "resize",
  debounce(() => {
    try {
      if (smoother && typeof smoother.update === "function") smoother.update();
      ScrollTrigger.refresh();
    } catch (e) {
      console.warn("resize handler error:", e);
    }
  }, 150),
);

// ----------------------------------------------------------
// 12) ResizeObserver — Keeps Layout Reactive
// ----------------------------------------------------------
if (window.ResizeObserver) {
  const ro = new ResizeObserver(
    debounce(() => {
      try {
        if (smoother && typeof smoother.update === "function")
          smoother.update();
        ScrollTrigger.refresh();
      } catch (e) {
        console.warn("ResizeObserver error:", e);
      }
    }, 200),
  );
  ro.observe(document.body);
}

// TAB SELECTION SCROLL
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( () => {
  gsap.registerPlugin(ScrollToPlugin);

  const menuLinks = document.querySelectorAll(".pinned_tab ul li a");

  menuLinks.forEach((link) => {
    link?.addEventListener("click", function (e) {
      e.preventDefault();

      let text = this.textContent.trim();

      let targetSection = null;

      // ---------- IF CONDITIONS ----------
      if (text === "Fine Fragrances") {
        targetSection = ".first_fragnance_sec";
      } else if (text === "Personal Care") {
        targetSection = ".second_fragnance_sec";
      } else if (text === "Air Care") {
        targetSection = ".third_fragnance_sec";
      } else if (text === "Home Care") {
        targetSection = ".four_fragnance_sec";
      }
      // -----------------------------------

      if (targetSection) {
        gsap.to(window, {
          duration: 1, // slower scroll
          scrollTo: {
            y: targetSection,
            offsetY: 140,
          },
          ease: "power3.out",
        });
      }
    });
  });
});

// for menu link same page (only intercept if link targets an in-page # section, not /service-enquiry)
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( () => {
  gsap.registerPlugin(ScrollToPlugin);

  const menuLinks = document.querySelectorAll(".offer_menu ul li a");

  menuLinks.forEach((link) => {
    link?.addEventListener("click", function () {
      $(".toogleBtn").removeClass("btnActive");
      $(".headerArea").removeClass("mobActive");
      $(".hasdropdown").removeClass("showDropdown");
    });
  });
});

// For menu link other page

(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( () => {
  gsap.registerPlugin(ScrollToPlugin);

  function scrollToSection(sectionNumber) {
    let targetSection = null;

    if (sectionNumber == 1) {
      targetSection = "#website-dev";
    } else if (sectionNumber == 2) {
      targetSection = "#app-dev";
    } else if (sectionNumber == 3 || sectionNumber == 4) {
      targetSection = "#custom-software";
    }

    if (targetSection && document.querySelector(targetSection)) {
      gsap.to(window, {
        duration: 1,
        scrollTo: {
          y: targetSection,
          offsetY: 90,
        },
        ease: "power3.out",
      });
    }
  }

  const urlParams = new URLSearchParams(window.location.search);
  const sectionId = urlParams.get("text");

  if (sectionId) {
    scrollToSection(sectionId);
  }
});

// QUALITY PAGE SLIDER

var swiper = new Swiper(".clientSlider", {
  direction: "vertical",
  loop: true,
  slidesPerView: 4,
  speed: 2500, // fast & smooth
  allowTouchMove: false,
  autoplay: {
    delay: 0,
  },
});

//KNOW MORE BUTTON ANIMATION

// $(document).ready(function () {
//   $(".explore-lottie").each(function () {
//     const el = this;
//     const root = window.location.origin + "/imperial";
//     const jsonPath = root + $(el).data("json"); // grabbing the json file path
//     console.log(jsonPath, "JSON PATHHHHHHH-*************");
//     const anim = lottie.loadAnimation({
//       container: el,
//       renderer: "svg",
//       loop: false,
//       autoplay: false,
//       path: jsonPath,
//     });

//     $(el)
//       .on("mouseenter", function () {
//         anim.setDirection(1); // forward // animation will go forward
//         anim.setSpeed(2); // animation speed default as per json
//         anim.play();
//       })
//       .on("mouseleave", function () {
//         anim.setDirection(-1); // reverse // animation will go backward
//         anim.setSpeed(3); // animation speed to make the reverse animation faster as per figma
//         anim.play();
//       });
//   });
// });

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

// window.history.scrollRestoration = "manual";
// window.scrollTo(0, 0);

(function () {
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".offer-anim-card").forEach(function (card, idx) {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: "top 85%" },
        y: 40,
        opacity: 0,
        duration: 0.75,
        delay: (idx % 3) * 0.12,
        ease: "power2.out",
      });
    });
  }
})();
