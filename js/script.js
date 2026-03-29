document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const modal = document.querySelector("[data-modal]");
  const modalClose = document.querySelector("[data-modal-close]");
  const cookieBanner = document.querySelector("[data-cookie-banner]");
  const acceptCookies = document.querySelector("[data-cookie-action='accept']");
  const declineCookies = document.querySelector("[data-cookie-action='decline']");
  const yearTargets = document.querySelectorAll("[data-year]");
  const forms = document.querySelectorAll("[data-lead-form]");
  const ctaButtons = document.querySelectorAll("[data-open-modal]");

  yearTargets.forEach((target) => {
    target.textContent = String(new Date().getFullYear());
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const setModalVisibility = (show, service = "") => {
    if (!modal) {
      return;
    }

    modal.classList.toggle("show", show);
    modal.setAttribute("aria-hidden", show ? "false" : "true");
    body.classList.toggle("no-scroll", show);

    const serviceSelect = modal.querySelector("select[name='service']");
    if (serviceSelect) {
      serviceSelect.value = service || serviceSelect.value;
    }
  };

  ctaButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedService = button.getAttribute("data-service") || "";
      setModalVisibility(true, selectedService);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", () => setModalVisibility(false));
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        setModalVisibility(false);
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setModalVisibility(false);
    }
  });

  const consentKey = "happytails_cookie_choice";
  if (cookieBanner && !localStorage.getItem(consentKey)) {
    cookieBanner.classList.add("show");
  }

  const closeCookieBanner = (choice) => {
    localStorage.setItem(consentKey, choice);
    if (cookieBanner) {
      cookieBanner.classList.remove("show");
    }
  };

  if (acceptCookies) {
    acceptCookies.addEventListener("click", () => closeCookieBanner("accepted"));
  }

  if (declineCookies) {
    declineCookies.addEventListener("click", () => closeCookieBanner("declined"));
  }

  const validateForm = (form) => {
    const name = form.querySelector("[name='name']");
    const email = form.querySelector("[name='email']");
    const phone = form.querySelector("[name='phone']");
    const service = form.querySelector("[name='service']");
    const consent = form.querySelector("[name='consent']");
    const errorBox = form.querySelector(".form-error");
    const successBox = form.querySelector(".form-success");
    const errors = [];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !name.value.trim()) {
      errors.push("Please enter your full name.");
    }

    if (!email || !emailPattern.test(email.value.trim())) {
      errors.push("Please enter a valid email address.");
    }

    if (!phone || !phone.value.trim()) {
      errors.push("Please enter your phone number.");
    }

    if (!service || !service.value) {
      errors.push("Please select a service.");
    }

    if (!consent || !consent.checked) {
      errors.push("Please agree to the Privacy Policy and Terms & Conditions.");
    }

    if (errors.length > 0) {
      if (errorBox) {
        errorBox.textContent = errors[0];
        errorBox.classList.add("show");
      }
      if (successBox) {
        successBox.classList.remove("show");
      }
      return false;
    }

    if (errorBox) {
      errorBox.classList.remove("show");
    }

    if (successBox) {
      successBox.classList.add("show");
    }

    return true;
  };

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const valid = validateForm(form);

      if (!valid) {
        return;
      }

      form.reset();

      const successBox = form.querySelector(".form-success");
      if (successBox) {
        successBox.textContent = "Thanks for reaching out. Our team will contact you shortly to confirm the best care plan for your pet.";
      }
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((item) => observer.observe(item));
  } else {
    reveals.forEach((item) => item.classList.add("in-view"));
  }
});
