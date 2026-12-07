"use strict";

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const activeAnimations = new Set();
  const animationsByElement = new WeakMap();
  const progress = document.createElement("div");
  const progressFill = document.createElement("span");

  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  progressFill.className = "scroll-progress-fill";
  progress.append(progressFill);
  document.body.prepend(progress);

  function animate(element, keyframes, options) {
    if (
      reduceMotion.matches ||
      !element ||
      typeof element.animate !== "function"
    ) {
      return;
    }

    const previousAnimation = animationsByElement.get(element);
    previousAnimation?.cancel();
    activeAnimations.delete(previousAnimation);
    const animation = element.animate(keyframes, {
      duration: 300,
      easing: "cubic-bezier(0.2, 0.75, 0.25, 1)",
      fill: "both",
      ...options,
    });
    activeAnimations.add(animation);
    animationsByElement.set(element, animation);
    animation.addEventListener(
      "finish",
      () => {
        animation.cancel();
        activeAnimations.delete(animation);
        if (animationsByElement.get(element) === animation) {
          animationsByElement.delete(element);
        }
      },
      { once: true },
    );
  }

  window.atmMotion = Object.freeze({
    pulse(element) {
      animate(
        element,
        [
          { transform: "scale(1)" },
          { transform: "scale(1.1)" },
          { transform: "scale(1)" },
        ],
        { duration: 280 },
      );
    },
    confirm(element) {
      animate(
        element,
        [
          { opacity: 0.45, transform: "translateY(0.5rem) scale(0.98)" },
          { opacity: 1, transform: "translateY(0) scale(1)" },
        ],
        { duration: 420 },
      );
    },
    openBag(element) {
      animate(
        element,
        [
          { boxShadow: "0 0 0 0 rgb(29 78 216 / 0%)" },
          { boxShadow: "0 0 0 0.45rem rgb(29 78 216 / 18%)" },
          { boxShadow: "0 0 0 0 rgb(29 78 216 / 0%)" },
        ],
        { duration: 760 },
      );
    },
  });

  reduceMotion.addEventListener("change", (event) => {
    if (!event.matches) return;
    for (const animation of activeAnimations) animation.cancel();
    activeAnimations.clear();
    document
      .querySelectorAll("[data-motion-reveal]")
      .forEach((element) => element.classList.add("is-visible"));
  });

  let frameRequested = false;
  function updateProgress() {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const progressValue =
      maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
    progressFill.style.transform = `scaleX(${progressValue})`;
    frameRequested = false;
  }

  function scheduleProgressUpdate() {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(updateProgress);
  }

  window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
  window.addEventListener("resize", scheduleProgressUpdate);
  window.addEventListener("pageshow", scheduleProgressUpdate);
  updateProgress();

  for (const link of document.querySelectorAll(".bag-link[href*='#']")) {
    const destination = new URL(link.href, window.location.href);
    if (
      destination.pathname === window.location.pathname &&
      destination.hash === "#demo-bag"
    ) {
      link.addEventListener("click", () => {
        const bag = document.querySelector("#demo-bag");
        window.atmMotion.openBag(bag);
      });
    }
  }

  if (reduceMotion.matches || typeof window.IntersectionObserver !== "function")
    return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
  );
  const observed = new Set();

  function reveal(element, index = 0) {
    if (element.hidden || observed.has(element)) return;
    observed.add(element);
    element.dataset.motionReveal = "";
    element.style.setProperty("--motion-delay", `${Math.min(index, 5) * 55}ms`);
    observer.observe(element);
  }

  for (const selector of [
    ".product-section",
    ".product-information",
    ".ab-editorial",
    ".tee-details",
    ".bag-section",
    ".ab-version-bar",
  ]) {
    for (const group of document.querySelectorAll(selector)) {
      [...group.children].forEach((child, index) => reveal(child, index));
    }
  }

  for (const section of document.querySelectorAll(
    "main > section:not(.product-section):not(.ab-editorial):not(.tee-details):not(.bag-section)",
  )) {
    reveal(section);
  }
})();
