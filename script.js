tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#f8f9fa",
        tertiary: "#2e2100",
        surface: "#f8f9fa",
        "inverse-primary": "#a3cce1",
        "on-secondary": "#ffffff",
        "on-error-container": "#93000a",
        "outline-variant": "#c1c7cc",
        "surface-container": "#edeeef",
        "on-tertiary-fixed-variant": "#5a4400",
        "on-surface-variant": "#41484b",
        "surface-dim": "#d9dadb",
        "on-surface": "#191c1d",
        "surface-variant": "#e1e3e4",
        secondary: "#8e4e14",
        "on-error": "#ffffff",
        "primary-fixed-dim": "#a3cce1",
        "on-primary-fixed": "#001f2a",
        "surface-container-highest": "#e1e3e4",
        "secondary-fixed-dim": "#ffb780",
        "surface-container-low": "#f3f4f5",
        "on-secondary-fixed": "#2f1400",
        "on-tertiary-container": "#c09e48",
        error: "#ba1a1a",
        primary: "#002734",
        "surface-container-lowest": "#ffffff",
        "secondary-fixed": "#ffdcc4",
        "tertiary-fixed": "#ffdf96",
        "on-tertiary": "#ffffff",
        "on-primary": "#ffffff",
        "on-secondary-container": "#783d01",
        "on-tertiary-fixed": "#251a00",
        "primary-fixed": "#bfe9fe",
        "on-secondary-fixed-variant": "#6f3800",
        "primary-container": "#0f3d4e",
        "tertiary-fixed-dim": "#e7c268",
        "tertiary-container": "#483600",
        "secondary-container": "#ffab69",
        outline: "#71787c",
        "inverse-on-surface": "#f0f1f2",
        "error-container": "#ffdad6",
        "surface-container-high": "#e7e8e9",
        "on-background": "#191c1d",
        "on-primary-fixed-variant": "#214c5d",
        "surface-tint": "#3b6476",
        "surface-bright": "#f8f9fa",
        "on-primary-container": "#7fa8bc",
        "inverse-surface": "#2e3132"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "margin-mobile": "24px",
        gutter: "32px",
        "touch-target-min": "48px",
        "container-max": "1280px",
        unit: "8px"
      },
      fontFamily: {
        "headline-md": ["\"Source Serif 4\""],
        "display-lg-mobile": ["\"Source Serif 4\""],
        "display-lg": ["\"Source Serif 4\""],
        "body-md": ["Atkinson Hyperlegible Next"],
        "label-lg": ["Atkinson Hyperlegible Next"],
        "label-md": ["Atkinson Hyperlegible Next"],
        "headline-lg": ["\"Source Serif 4\""],
        "body-lg": ["Atkinson Hyperlegible Next"]
      },
      fontSize: {
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "display-lg-mobile": ["40px", { lineHeight: "48px", fontWeight: "700" }],
        "display-lg": ["56px", { lineHeight: "64px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-md": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "label-lg": ["16px", { lineHeight: "24px", letterSpacing: "0.01em", fontWeight: "700" }],
        "label-md": ["14px", { lineHeight: "20px", fontWeight: "600" }],
        "headline-lg": ["32px", { lineHeight: "40px", fontWeight: "600" }],
        "body-lg": ["20px", { lineHeight: "30px", fontWeight: "400" }]
      }
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("opacity-100", "translate-y-0");
        entry.target.classList.remove("opacity-0", "translate-y-8");
      }
    });
  }, observerOptions);

  document.querySelectorAll("section > div:not([data-no-reveal])").forEach((el) => {
    el.classList.add("transition-all", "duration-700", "opacity-0", "translate-y-8");
    observer.observe(el);
  });

  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      const expanded = mobileMenuButton.getAttribute("aria-expanded") === "true";
      mobileMenuButton.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.classList.toggle("hidden");
      mobileMenuButton.querySelector("span").textContent = expanded ? "menu" : "close";
    });
  }

  const header = document.querySelector("header");
  if (header) {
    const toggleHeaderShadow = () => {
      header.classList.toggle("shadow-lg", window.scrollY > 20);
    };

    toggleHeaderShadow();
    window.addEventListener("scroll", toggleHeaderShadow, { passive: true });
  }

  const registrationForm = document.getElementById("registration-form");
  const registrationMessage = document.getElementById("registration-message");

  if (registrationForm && registrationMessage) {
    registrationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(registrationForm);
      const age = Number(formData.get("age"));

      registrationMessage.className = "mt-6 rounded-lg p-4";

      if (!registrationForm.checkValidity() || age < 50) {
        registrationMessage.classList.add("bg-error-container", "text-on-error-container");
        registrationMessage.textContent = age < 50
          ? "You must be at least 50 years old to register."
          : "Please complete all required fields with valid information.";
        registrationMessage.focus();
        return;
      }

      const registrationDetails = [
        "New G'ADR registration interest",
        `Name: ${formData.get("firstName")} ${formData.get("lastName")}`,
        `Email: ${formData.get("email")}`,
        `Phone: ${formData.get("phone")}`,
        `Age: ${formData.get("age")}`,
        `Program: ${formData.get("program")}`
      ].join("\n");
      const whatsappUrl = `https://wa.me/256754479441?text=${encodeURIComponent(registrationDetails)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      registrationMessage.classList.add("bg-secondary-fixed", "text-on-secondary-fixed");
      registrationMessage.textContent = "Your registration details are ready to send on WhatsApp.";
      registrationForm.reset();
    });
  }

  const paymentForm = document.getElementById("payment-form");
  const paymentMessage = document.getElementById("payment-message");

  if (paymentForm && paymentMessage) {
    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!paymentForm.checkValidity()) {
        paymentForm.reportValidity();
        return;
      }

      paymentMessage.className = "mt-6 rounded-lg p-4 bg-secondary-fixed text-on-secondary-fixed";
      paymentMessage.textContent = "Thank you. Your payment confirmation has been received for verification.";
      paymentMessage.focus();
      paymentForm.reset();
    });
  }
});
// HERO PHOTO SLIDESHOW
document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(".hero-slide");
    const dotsContainer = document.getElementById("hero-dots");
    const prevButton = document.getElementById("hero-prev");
    const nextButton = document.getElementById("hero-next");

    if (!slides.length || !dotsContainer || !prevButton || !nextButton) {
        return;
    }

    let currentSlide = 0;
    let slideshowTimer;

    dotsContainer.innerHTML = "";

    const dots = [];

    slides.forEach((slide, index) => {
        const dot = document.createElement("button");
        dot.className = "hero-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", "Show photograph " + (index + 1));

        dot.addEventListener("click", function () {
            showSlide(index);
            restartTimer();
        });

        dotsContainer.appendChild(dot);
        dots.push(dot);
    });

    function showSlide(index) {
        slides[currentSlide].classList.remove("active");
        dots[currentSlide].classList.remove("active");

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function previousSlide() {
        showSlide(currentSlide - 1);
    }

    function restartTimer() {
        clearInterval(slideshowTimer);
        slideshowTimer = setInterval(nextSlide, 5000);
    }

    nextButton.addEventListener("click", function () {
        nextSlide();
        restartTimer();
    });

    prevButton.addEventListener("click", function () {
        previousSlide();
        restartTimer();
    });

    showSlide(0);
    restartTimer();
});

document.addEventListener("DOMContentLoaded", () => {
  const widget = document.getElementById("did-you-know-widget");
  const launcher = document.getElementById("did-you-know-open");
  const factElement = document.getElementById("did-you-know-fact");
  const closeButton = document.getElementById("did-you-know-close");

  if (!widget || !launcher || !factElement || !closeButton) {
    return;
  }

  const facts = [
    "Ageing is not retirement from relevance. GEROEX advocates for continued participation, productivity and contribution by older persons in society.",
    "Older persons are valuable community resources. Their wisdom, knowledge and life experiences can contribute to mentorship, leadership and conflict resolution.",
    "Small groups can make a big difference. GEROEX promotes Senior Citizen Fellowships at places of worship and Comredships at workplaces and within communities.",
    "Elders can be agents of peace. Through Gerontological Alternative Dispute Resolution (G'ADR), older persons are empowered to participate in mediation and dispute settlement.",
    "Retirement can open new opportunities. GEROEX encourages retirees to re-engage in productive activities, including socio-economic initiatives such as urban farming.",
    "Older persons belong in governance spaces. GEROEX advocates for their continued involvement in decision-making and community leadership.",
    "Gerontology and Geriatrics complement each other. Gerontologists and geriatricians can work together to promote better ageing experiences.",
    "Ageing is a holistic experience. It involves physical, social, emotional, economic and personal well-being.",
    "50+ is a beginning, not an ending. GEROEX recognises people aged 50 and above as individuals with continued potential, purpose and opportunities.",
    "Connection is essential to well-being. GEROEX promotes meaningful relationships to help combat loneliness, isolation and social exclusion.",
    "GEROEX embraces the 4D philosophy: Desirous, Decided, Determined and Disciplined.",
    "GEROEX believes in being small enough to care and big enough to celebrate.",
    "GEROEX promotes intergenerational relationships. Older and younger generations can learn from, support and complement one another.",
    "Older persons can remain economically productive. Retirement does not have to mean withdrawing from economic participation.",
    "GEROEX's guiding philosophy is simple: Adding Life to Years, Not Just Years to Life."
  ];
  let currentFact = 0;
  let factTimer;

  const showFact = () => {
    factElement.textContent = facts[currentFact];
  };

  const openWidget = () => {
    launcher.hidden = true;
    widget.classList.add("is-visible");
    widget.setAttribute("aria-hidden", "false");
    clearInterval(factTimer);
    factTimer = window.setInterval(() => {
      currentFact = (currentFact + 1) % facts.length;
      showFact();
    }, 8000);
  };

  const closeWidget = () => {
    clearInterval(factTimer);
    launcher.hidden = false;
    launcher.focus();
    widget.classList.remove("is-visible");
    widget.setAttribute("aria-hidden", "true");
  };

  showFact();
  window.setTimeout(openWidget, 4500);

  closeButton.addEventListener("click", closeWidget);
  launcher.addEventListener("click", () => {
    openWidget();
    closeButton.focus();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.getElementById("why-join-carousel");
  const deck = document.getElementById("why-join-deck");
  const position = document.getElementById("why-join-position");
  const previousButton = document.getElementById("why-join-previous");
  const nextButton = document.getElementById("why-join-next");
  const toggleButton = document.getElementById("why-join-toggle");

  if (!carousel || !deck || !position || !previousButton || !nextButton || !toggleButton) {
    return;
  }

  const cards = Array.from(deck.querySelectorAll(".why-join-card"));
  if (cards.length < 2) {
    return;
  }

  let currentIndex = 0;
  let isPlaying = true;
  let isHovered = false;
  let hasFocus = false;
  let timer;

  const render = () => {
    cards.forEach((card, index) => {
      const isActive = index === currentIndex;
      card.classList.toggle("is-active", isActive);
      card.setAttribute("aria-hidden", String(!isActive));
    });

    position.textContent = `${currentIndex + 1} of ${cards.length}`;
    toggleButton.textContent = isPlaying ? "Pause" : "Play";
    toggleButton.setAttribute("aria-pressed", String(isPlaying));
    toggleButton.setAttribute("aria-label", isPlaying ? "Pause reasons carousel" : "Play reasons carousel");
  };

  const changeCard = (step) => {
    currentIndex = (currentIndex + step + cards.length) % cards.length;
    render();
  };

  const updateTimer = () => {
    window.clearInterval(timer);
    if (isPlaying && !isHovered && !hasFocus && !document.hidden) {
      timer = window.setInterval(() => changeCard(1), 10000);
    }
  };

  previousButton.addEventListener("click", () => {
    changeCard(-1);
    updateTimer();
  });

  nextButton.addEventListener("click", () => {
    changeCard(1);
    updateTimer();
  });

  toggleButton.addEventListener("click", () => {
    isPlaying = !isPlaying;
    render();
    updateTimer();
  });

  carousel.addEventListener("mouseenter", () => {
    isHovered = true;
    updateTimer();
  });

  carousel.addEventListener("mouseleave", () => {
    isHovered = false;
    updateTimer();
  });

  carousel.addEventListener("focusin", () => {
    hasFocus = true;
    updateTimer();
  });

  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) {
      hasFocus = false;
      updateTimer();
    }
  });

  document.addEventListener("visibilitychange", updateTimer);
  render();
  updateTimer();
});