/* BrightSmile Dental — motion
   Initial states are set from JS (gsap.from), so content stays
   visible if JS or the CDN fails. */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Header: solid background once past the hero, mobile drawer, current section */
(() => {
  const header = document.getElementById("site-header");
  const nav = document.getElementById("site-nav");
  const menuBtn = document.getElementById("menu-btn");
  if (!header || !nav || !menuBtn) return;

  const setStuck = () => header.classList.toggle("is-stuck", window.scrollY > 80);
  setStuck();
  window.addEventListener("scroll", setStuck, { passive: true });

  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
    document.body.style.removeProperty("overflow");
  };

  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  });

  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      menuBtn.focus();
    }
  });

  // Mark the section currently in view
  const links = [...nav.querySelectorAll("a")];
  const targets = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && targets.length) {
    const seen = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) seen.add(entry.target.id);
          else seen.delete(entry.target.id);
        });
        links.forEach((a) => {
          const id = a.getAttribute("href").slice(1);
          if (seen.has(id)) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    targets.forEach((t) => observer.observe(t));
  }
})();

/* FAQ needs no JS: <details> handles state, CSS handles the reveal. */

/* Only one answer open at a time — keeps the list scannable */
(() => {
  const items = [...document.querySelectorAll(".qa")];
  items.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      items.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
})();

if (window.gsap && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);

  // Hero: masked line reveal + slow photo settle
  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

  intro
    .from(".hero__line-inner", {
      yPercent: 110,
      duration: 0.9,
      stagger: 0.08,
    })
    .from(
      ".hero__meta",
      { y: 24, opacity: 0, duration: 0.6 },
      "-=0.45"
    )
    .from(
      ".site-header",
      { y: -16, opacity: 0, duration: 0.6 },
      "<"
    );

  gsap.from(".hero__photo", {
    scale: 1.08,
    duration: 2.4,
    ease: "power2.out",
  });

  // Parallax: photo drifts slower than scroll (subtle)
  gsap.to(".hero__photo", {
    yPercent: 8,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  // Scroll reveals: each group's children rise in once, staggered
  gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
    gsap.from(group.querySelectorAll("[data-reveal]"), {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.06,
      scrollTrigger: {
        trigger: group,
        start: "top 80%",
        once: true,
      },
    });
  });
}
