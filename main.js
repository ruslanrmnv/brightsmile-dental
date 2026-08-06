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

  /* body overflow alone can't hold the page still once ScrollSmoother owns
     the scroll — it moves content with a transform, so pause it too. */
  const lockScroll = (locked) => {
    if (locked) document.body.style.overflow = "hidden";
    else document.body.style.removeProperty("overflow");
    const smoother = window.ScrollSmoother && ScrollSmoother.get();
    if (smoother) smoother.paused(locked);
  };

  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
    lockScroll(false);
  };

  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    lockScroll(open);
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

/* Contact form: no backend, so answer in the page instead of POSTing to "#"
   and losing everything the visitor typed. Native validation runs first —
   this only fires once the fields are actually valid. */
(() => {
  const form = document.querySelector(".contact__form");
  if (!form) return;

  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector(".contact__status");
  const nameField = form.querySelector("#contact-name");
  const label = button.textContent;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    button.disabled = true;
    button.textContent = "Sending";
    status.textContent = "";

    setTimeout(() => {
      const name = nameField.value.trim().split(" ")[0];
      status.textContent = name
        ? `Thanks, ${name}. You'd hear back within a working day — but this is a demo, so nothing was sent.`
        : "Thanks. You'd hear back within a working day — but this is a demo, so nothing was sent.";
      button.disabled = false;
      button.textContent = label;
      form.reset();
    }, 700);
  });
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

  /* Inertial scroll — desktop pointers only. The native scrollbar stays the
     source of truth and the content eases toward it, so keyboard, drawer
     scroll-lock and the is-stuck header all keep working. Touch keeps the
     platform's own scroll feel. */
  let smoother = null;
  if (window.ScrollSmoother && window.matchMedia("(pointer: fine)").matches) {
    gsap.registerPlugin(ScrollSmoother);
    smoother = ScrollSmoother.create({
      smooth: 1,
      effects: true, // reads data-speed (intro portrait drifts at 0.94)
    });

    // Anchor links ride the same easing instead of jumping
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || link.classList.contains("skip-link")) return;
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      gsap.to(smoother, {
        scrollTop: Math.max(0, smoother.offset(target, "top top") - 80),
        duration: 1,
        ease: "power3.inOut",
      });
      history.pushState(null, "", link.getAttribute("href"));
    });
  }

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
      // the header's children, never the header itself: a transform on it
      // would make the fixed drawer resolve against the header, not the viewport.
      // clearProps hands the drawer's opacity back to CSS once the intro is done.
      [".logo", ".site-nav", ".site-header__actions"],
      { y: -16, opacity: 0, duration: 0.6, clearProps: "opacity,transform" },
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

  /* Section titles reveal like the hero: lines slide out of a mask.
     The .line spans are built here, so titles render as plain text
     when JS is off or reduced motion is on. */
  const splitTitleLines = (title) => {
    if (!title) return [];
    const parts = title.innerHTML.split(/<br\s*\/?>/i);
    title.innerHTML = parts
      .map((p) => `<span class="line"><span class="line-inner">${p.trim()}</span></span>`)
      .join("");
    return title.querySelectorAll(".line-inner");
  };

  /* Scroll reveals, one scenario per section:
     title lines rise out of their masks, then the rest follows. */
  gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
    const lines = splitTitleLines(group.querySelector(".section-title"));
    if (lines.length) {
      gsap.from(lines, {
        yPercent: 120,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: { trigger: group, start: "top 80%", once: true },
      });
    }

    const items = group.querySelectorAll("[data-reveal]");
    if (items.length) {
      gsap.from(items, {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.07,
        delay: lines.length ? 0.15 : 0,
        scrollTrigger: { trigger: group, start: "top 80%", once: true },
      });
    }
  });
}
