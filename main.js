/* BrightSmile Dental — motion
   Initial states are set from JS (gsap.from), so content stays
   visible if JS or the CDN fails. */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
