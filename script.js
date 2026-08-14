/* ============================================================
   JANAKALYAN PRIMARY SCHOOL — SCRIPT ENGINE
   - Live Validation & FormSubmit.co AJAX Endpoint Integration
   - Real-time Destination: sparshdhital.official@gmail.com
   - Smooth Interactivity & Accessible Fallbacks
============================================================ */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initCurrentYear();
  initMobileMenu();
  initHeader();
  initScrollReveal();
  initBackToTop();
  initContactForm();
  initChatbot();
  initActiveNavigation();
});

/* ============================================================
   CURRENT YEAR
============================================================ */
function initCurrentYear() {
  const yearEls = document.querySelectorAll("#current-year");
  const year = new Date().getFullYear();
  yearEls.forEach((el) => (el.textContent = year));
}

/* ============================================================
   MOBILE NAVIGATION MENU
============================================================ */
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  const openIcon = document.getElementById("menu-open-icon");
  const closeIcon = document.getElementById("menu-close-icon");

  if (!toggle || !menu) return;

  function toggleDrawer() {
    const isHidden = menu.classList.toggle("hidden");
    toggle.setAttribute("aria-expanded", !isHidden);
    if (openIcon && closeIcon) {
      openIcon.classList.toggle("hidden", !isHidden);
      closeIcon.classList.toggle("hidden", isHidden);
    }
  }

  toggle.addEventListener("click", toggleDrawer);

  menu.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.add("hidden");
      toggle.setAttribute("aria-expanded", "false");
      if (openIcon && closeIcon) {
        openIcon.classList.remove("hidden");
        closeIcon.classList.add("hidden");
      }
    });
  });
}

/* ============================================================
   STICKY HEADER EFFECTS
============================================================ */
function initHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 20) {
        header.classList.add("py-1");
      } else {
        header.classList.remove("py-1");
      }
    },
    { passive: true },
  );
}

/* ============================================================
   INTERSECTION OBSERVER FOR SCROLL REVEAL
============================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll("[data-reveal]");
  if (!elements.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  elements.forEach((el) => observer.observe(el));
}

/* ============================================================
   BACK TO TOP BUTTON
============================================================ */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 400) {
        btn.classList.remove(
          "pointer-events-none",
          "opacity-0",
          "translate-y-4",
        );
        btn.classList.add("opacity-100", "translate-y-0");
      } else {
        btn.classList.add("pointer-events-none", "opacity-0", "translate-y-4");
        btn.classList.remove("opacity-100", "translate-y-0");
      }
    },
    { passive: true },
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ============================================================
   CONTACT FORM VALIDATION & SUBMISSION
============================================================ */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const submitBtn = document.getElementById("contact-submit");
  const submitText = document.getElementById("contact-submit-text");
  const submitSpinner = document.getElementById("contact-submit-spinner");
  const formStatus = document.getElementById("form-status");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorEl, msg) {
    input.classList.add("border-rose-400", "ring-1", "ring-rose-400");
    input.setAttribute("aria-invalid", "true");
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.classList.remove("hidden");
    }
  }

  function clearFieldError(input, errorEl) {
    input.classList.remove("border-rose-400", "ring-1", "ring-rose-400");
    input.removeAttribute("aria-invalid");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.add("hidden");
    }
  }

  function validate() {
    let isValid = true;

    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      setFieldError(
        nameInput,
        nameError,
        "Please provide your full name (at least 2 characters).",
      );
      isValid = false;
    } else {
      clearFieldError(nameInput, nameError);
    }

    if (!emailRegex.test(emailInput.value.trim())) {
      setFieldError(
        emailInput,
        emailError,
        "Please enter a valid email address.",
      );
      isValid = false;
    } else {
      clearFieldError(emailInput, emailError);
    }

    if (!messageInput.value.trim() || messageInput.value.trim().length < 8) {
      setFieldError(
        messageInput,
        messageError,
        "Please enter your message (at least 8 characters).",
      );
      isValid = false;
    } else {
      clearFieldError(messageInput, messageError);
    }

    return isValid;
  }

  // Real-time input listeners
  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input === nameInput && nameInput.value.trim().length >= 2)
        clearFieldError(nameInput, nameError);
      if (input === emailInput && emailRegex.test(emailInput.value.trim()))
        clearFieldError(emailInput, emailError);
      if (input === messageInput && messageInput.value.trim().length >= 8)
        clearFieldError(messageInput, messageError);
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!validate()) return;

    // Loading State
    submitBtn.disabled = true;
    submitText.textContent = "Sending Enquiry...";
    submitSpinner.classList.remove("hidden");
    formStatus.classList.add("hidden");

    const formData = new FormData(form);

    try {
      /* FormSubmit AJAX Endpoint targeting sparshdhital.official@gmail.com */
      const response = await fetch(
        "https://formsubmit.co/ajax/sparshdhital.official@gmail.com",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: formData,
        },
      );

      if (!response.ok)
        throw new Error("Submission network response was not ok");

      // Success Display
      formStatus.className =
        "rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-center text-sm font-medium text-emerald-200";
      formStatus.textContent =
        "✓ Thank you! Your enquiry has been received. We will get back to you shortly.";
      formStatus.classList.remove("hidden");

      form.reset();
    } catch (err) {
      // Error Display
      formStatus.className =
        "rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-center text-sm font-medium text-rose-200";
      formStatus.textContent =
        "⚠ Message could not be sent. Please email directly to sparshdhital.official@gmail.com";
      formStatus.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitText.textContent = "Send Enquiry";
      submitSpinner.classList.add("hidden");
    }
  });
}

/* ============================================================
   ACCESSIBLE CHATBOT LOGIC
============================================================ */
function initChatbot() {
  const toggle = document.getElementById("chatbot-toggle");
  const bot = document.getElementById("chatbot");
  const close = document.getElementById("chatbot-close");
  const form = document.getElementById("chatbot-form");
  const input = document.getElementById("chatbot-input");
  const msgBox = document.getElementById("chatbot-messages");

  if (!toggle || !bot) return;

  toggle.addEventListener("click", () => bot.classList.toggle("hidden"));
  if (close) close.addEventListener("click", () => bot.classList.add("hidden"));

  function replyBot(query) {
    const q = query.toLowerCase();
    let reply =
      "I can assist with admissions, academics, faculty, and timings. You can also write directly to sparshdhital.official@gmail.com.";

    if (
      q.includes("admission") ||
      q.includes("apply") ||
      q.includes("enroll")
    ) {
      reply =
        "Admissions for the upcoming academic session are open! Please submit the contact form below or email us.";
    } else if (q.includes("fee") || q.includes("cost")) {
      reply =
        "Our fee structure is transparent and inclusive. Please submit an enquiry to receive the complete breakdown.";
    } else if (q.includes("time") || q.includes("hour")) {
      reply = "School hours are Monday through Friday from 8:30 AM to 3:30 PM.";
    } else if (q.includes("hi") || q.includes("hello")) {
      reply =
        "Hello there! How can I assist you with Janakalyan Primary School today?";
    }

    const botMsg = document.createElement("div");
    botMsg.className = "rounded-xl bg-white/5 p-2.5 text-slate-200";
    botMsg.textContent = reply;
    msgBox.appendChild(botMsg);
    msgBox.scrollTop = msgBox.scrollHeight;
  }

  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;

      const userMsg = document.createElement("div");
      userMsg.className =
        "ml-auto rounded-xl bg-indigo-600 p-2.5 text-white max-w-[85%]";
      userMsg.textContent = val;
      msgBox.appendChild(userMsg);

      input.value = "";
      msgBox.scrollTop = msgBox.scrollHeight;

      setTimeout(() => replyBot(val), 400);
    });
  }
}

/* ============================================================
   ACTIVE NAVIGATION OBSERVER
============================================================ */
function initActiveNavigation() {
  const sections = document.querySelectorAll("[data-section]");
  const links = document.querySelectorAll("[data-nav-link]");
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          links.forEach((link) => {
            if (link.getAttribute("href") === `#${id}`) {
              link.classList.add("text-indigo-400", "font-bold");
              link.classList.remove("text-slate-300");
            } else {
              link.classList.remove("text-indigo-400", "font-bold");
              link.classList.add("text-slate-300");
            }
          });
        }
      });
    },
    { threshold: 0.3 },
  );

  sections.forEach((sec) => observer.observe(sec));
}