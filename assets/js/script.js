const menuButton = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav-links");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

const moreToggle = document.querySelector(".nav-more-toggle");
const moreMenu = document.querySelector(".nav-more");
if (moreToggle && moreMenu) {
  moreToggle.addEventListener("click", () => {
    const isOpen = moreMenu.classList.toggle("open");
    moreToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!moreMenu.contains(event.target)) {
      moreMenu.classList.remove("open");
      moreToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      moreMenu.classList.remove("open");
      moreToggle.setAttribute("aria-expanded", "false");
      moreToggle.focus();
    }
  });

  moreMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    moreMenu.classList.remove("open");
    moreToggle.setAttribute("aria-expanded", "false");
  }));
}

const whatsAppForm = document.querySelector("#whatsapp-enquiry-form");
if (whatsAppForm) {
  whatsAppForm.addEventListener("submit", () => {
    const name = document.querySelector("#whatsapp-name").value.trim();
    const phone = document.querySelector("#whatsapp-phone").value.trim();
    const email = document.querySelector("#whatsapp-email").value.trim();
    const subject = document.querySelector("#whatsapp-subject").value;
    const enquiry = document.querySelector("#whatsapp-enquiry-message").value.trim();
    const message = [
      "New enquiry from the Jarral & Bros website",
      "",
      `Name: ${name}`,
      `Mobile: ${phone}`,
      email ? `Email: ${email}` : "",
      `Subject: ${subject}`,
      "",
      `Message: ${enquiry}`
    ].filter(Boolean).join("\n");

    document.querySelector("#whatsapp-message").value = message;
  });
}

document.querySelectorAll("[data-slider]").forEach((slider, sliderIndex) => {
  const slides = Array.from(slider.querySelectorAll(".hero-slide"));
  if (slides.length < 2) return;

  let activeIndex = 0;
  let timer;

  const controls = document.createElement("div");
  controls.className = "slider-controls";

  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Show slide ${index + 1}`);
    dot.addEventListener("click", () => show(index));
    controls.appendChild(dot);
    return dot;
  });

  const show = (nextIndex) => {
    activeIndex = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === activeIndex);
      slide.setAttribute("aria-hidden", String(index !== activeIndex));
    });
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === activeIndex);
      dot.setAttribute("aria-current", index === activeIndex ? "true" : "false");
    });
  };

  slider.appendChild(controls);
  show(0);

  const start = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => show(activeIndex + 1), sliderIndex === 0 ? 5000 : 5500);
  };

  slider.addEventListener("mouseenter", () => window.clearInterval(timer));
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", () => window.clearInterval(timer));
  slider.addEventListener("focusout", start);
  start();
});

const revealTargets = document.querySelectorAll(
  "main > section, " +
  "main > section .compact-card, " +
  "main > section .product-card, " +
  "main > section .gallery-item, " +
  "main > section .quality-card, " +
  "main > section .mission-points > div, " +
  ".footer"
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealTargets.length && "IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("aos-animate");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -30px 0px"
  });

  document.body.classList.add("aos-enabled");
  let sectionIndex = 0;
  let cardIndex = 0;
  revealTargets.forEach((target, index) => {
    const isCard = target.matches(
      ".compact-card, .product-card, .gallery-item, .quality-card, .mission-points > div"
    );
    const directions = ["fade-up", "fade-left", "fade-right", "fade-down", "fade"];
    const animation = isCard ? "fade-up" : directions[sectionIndex++ % directions.length];

    target.dataset.aos = animation;
    target.style.setProperty("--aos-delay", `${(isCard ? cardIndex++ % 4 : index % 3) * 70}ms`);
    target.classList.add("aos-init");
    target.addEventListener("animationend", () => target.classList.remove("aos-init"), { once: true });
    revealObserver.observe(target);
  });
}

const parallaxTargets = document.querySelectorAll("[data-parallax]");
if (parallaxTargets.length && !reduceMotion) {
  let parallaxFrame = 0;
  const updateParallax = () => {
    parallaxFrame = 0;
    parallaxTargets.forEach(target => {
      const bounds = target.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;

      const distanceFromCenter = window.innerHeight / 2 - (bounds.top + bounds.height / 2);
      const speed = Number(target.dataset.parallaxSpeed) || 0.06;
      const offset = Math.max(-24, Math.min(24, distanceFromCenter * speed));
      target.style.setProperty("--parallax-offset", `${offset.toFixed(1)}px`);
    });
  };
  const scheduleParallax = () => {
    if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateParallax);
  };

  window.addEventListener("scroll", scheduleParallax, { passive: true });
  window.addEventListener("resize", scheduleParallax);
  updateParallax();
}
