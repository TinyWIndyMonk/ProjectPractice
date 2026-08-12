/* =========================================================
   JANAKALYAN PRIMARY SCHOOL
   Main JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* -----------------------------------------------------
       LOADER
    ----------------------------------------------------- */

  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      if (loader) {
        loader.classList.add("hidden");
      }
    }, 700);
  });

  /* -----------------------------------------------------
       HEADER / MOBILE NAVIGATION
    ----------------------------------------------------- */

  const header = document.getElementById("site-header");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");

      if (navToggle) {
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* -----------------------------------------------------
       HEADER SCROLL EFFECT
    ----------------------------------------------------- */

  const handleScroll = () => {
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    updateActiveNav();
    updateBackToTop();
  };

  window.addEventListener("scroll", handleScroll);

  /* -----------------------------------------------------
       ACTIVE NAVIGATION
    ----------------------------------------------------- */

  function updateActiveNav() {
    const sections = document.querySelectorAll("main section[id]");
    let currentSection = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 130;

      if (window.scrollY >= sectionTop) {
        currentSection = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");

      if (href === `#${currentSection}`) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  /* -----------------------------------------------------
       SCROLL REVEAL ANIMATION
    ----------------------------------------------------- */

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });

  /* -----------------------------------------------------
       COUNTER ANIMATION
    ----------------------------------------------------- */

  const counters = document.querySelectorAll("[data-target]");

  const animateCounter = (counter) => {
    const target = Number(counter.dataset.target);

    if (Number.isNaN(target)) {
      return;
    }

    const duration = 1500;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out animation
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(easedProgress * target);

      counter.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };

    requestAnimationFrame(updateCounter);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  counters.forEach((counter) => {
    counterObserver.observe(counter);
  });

  /* -----------------------------------------------------
       BACK TO TOP
    ----------------------------------------------------- */

  const backToTop = document.getElementById("backToTop");

  function updateBackToTop() {
    if (!backToTop) {
      return;
    }

    if (window.scrollY > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /* -----------------------------------------------------
       CONTACT FORM
    ----------------------------------------------------- */

  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formStatus = document.getElementById("formStatus");

  /*
       EmailJS configuration.

       Replace these three values with your EmailJS details
       if you want the form to actually send emails.
    */

  const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
  const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
  const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

  if (
    typeof emailjs !== "undefined" &&
    EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY"
  ) {
    emailjs.init({
      publicKey: EMAILJS_PUBLIC_KEY,
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!formStatus || !submitBtn) {
        return;
      }

      formStatus.textContent = "";
      formStatus.className = "form-status";

      const btnText = submitBtn.querySelector(".btn-text");
      const spinner = submitBtn.querySelector(".btn-spinner");

      if (btnText) {
        btnText.style.display = "none";
      }

      if (spinner) {
        spinner.style.display = "inline";
      }

      submitBtn.disabled = true;

      try {
        /*
                   If EmailJS is configured, send the form.
                */

        if (
          typeof emailjs !== "undefined" &&
          EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY" &&
          EMAILJS_SERVICE_ID !== "YOUR_SERVICE_ID" &&
          EMAILJS_TEMPLATE_ID !== "YOUR_TEMPLATE_ID"
        ) {
          await emailjs.sendForm(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            contactForm,
          );

          formStatus.textContent =
            "Thank you! Your enquiry has been sent successfully.";

          formStatus.classList.add("success");

          contactForm.reset();
        } else {
          /*
                       Demo mode when EmailJS isn't configured.
                    */

          await new Promise((resolve) => setTimeout(resolve, 700));

          formStatus.textContent =
            "Your enquiry has been received. Please configure EmailJS to send it by email.";

          formStatus.classList.add("success");

          contactForm.reset();
        }
      } catch (error) {
        console.error("EmailJS Error:", error);

        formStatus.textContent =
          "Sorry, something went wrong. Please try again.";

        formStatus.classList.add("error");
      } finally {
        if (btnText) {
          btnText.style.display = "inline";
        }

        if (spinner) {
          spinner.style.display = "none";
        }

        submitBtn.disabled = false;
      }
    });
  }

  /* -----------------------------------------------------
       AI CHATBOT
    ----------------------------------------------------- */

  const chatToggle = document.getElementById("chatToggle");
  const chatWindow = document.getElementById("chatWindow");
  const chatClose = document.getElementById("chatClose");
  const chatMessages = document.getElementById("chatMessages");
  const chatInput = document.getElementById("chatInput");
  const chatSend = document.getElementById("chatSend");
  const chatBadge = document.getElementById("chatBadge");

  const openIcon = document.querySelector(".open-icon");
  const closeIcon = document.querySelector(".close-icon");

  let chatInitialized = false;

  /* -----------------------------------------------------
       SCHOOL INFORMATION
    ----------------------------------------------------- */

  const schoolInfo = {
    name: "Janakalyan Primary School",

    phone: "+91 98765 43210",

    email: "info@janakalyanschool.edu",

    address: "123 School Road, Janakalyan Nagar, Maharashtra – 400001",

    timings: "Monday to Saturday, 8:00 AM to 4:00 PM",

    admission:
      "Admissions are open for the 2026–27 academic session. Please contact the school office for admission requirements and available seats.",

    courses:
      "We offer primary education along with science and discovery, digital learning, arts and culture, sports and wellness, and library and reading activities.",

    facilities:
      "Our school provides classrooms, digital learning facilities, science activities, library resources, sports and wellness activities, arts and cultural programs.",

    fees: "For the latest fee structure, please contact the school office at +91 98765 43210.",

    principal: "Dr. Sunita Sharma",

    experience: "The school has more than 28 years of educational experience.",

    students: "The school currently has more than 850 students.",

    teachers: "The school has more than 45 teachers and staff members.",
  };

  /* -----------------------------------------------------
       CHATBOT RESPONSES
    ----------------------------------------------------- */

  function getBotResponse(message) {
    const text = message.toLowerCase().trim();

    /* Greetings */

    if (
      text.includes("hello") ||
      text.includes("hi") ||
      text.includes("hey") ||
      text.includes("namaste")
    ) {
      return `
                Hello! 👋<br><br>
                Welcome to <strong>${schoolInfo.name}</strong>.
                How can I help you today?
            `;
    }

    /* Admissions */

    if (
      text.includes("admission") ||
      text.includes("admissions") ||
      text.includes("enroll") ||
      text.includes("enrollment") ||
      text.includes("apply")
    ) {
      return `
                📋 <strong>Admissions</strong><br><br>
                ${schoolInfo.admission}<br><br>
                You can also call us at
                <strong>${schoolInfo.phone}</strong>.
            `;
    }

    /* Courses / Academics */

    if (
      text.includes("course") ||
      text.includes("courses") ||
      text.includes("academic") ||
      text.includes("study") ||
      text.includes("class")
    ) {
      return `
                📚 <strong>Academics</strong><br><br>
                ${schoolInfo.courses}
            `;
    }

    /* Facilities */

    if (
      text.includes("facility") ||
      text.includes("facilities") ||
      text.includes("library") ||
      text.includes("laboratory") ||
      text.includes("lab") ||
      text.includes("playground")
    ) {
      return `
                🏫 <strong>School Facilities</strong><br><br>
                ${schoolInfo.facilities}
            `;
    }

    /* Timings */

    if (
      text.includes("time") ||
      text.includes("timing") ||
      text.includes("timings") ||
      text.includes("hours") ||
      text.includes("open")
    ) {
      return `
                🕒 <strong>School Timings</strong><br><br>
                ${schoolInfo.timings}
            `;
    }

    /* Fees */

    if (
      text.includes("fee") ||
      text.includes("fees") ||
      text.includes("cost") ||
      text.includes("tuition")
    ) {
      return `
                💰 <strong>Fee Structure</strong><br><br>
                ${schoolInfo.fees}
            `;
    }

    /* Contact */

    if (
      text.includes("contact") ||
      text.includes("phone") ||
      text.includes("number") ||
      text.includes("email") ||
      text.includes("address") ||
      text.includes("location")
    ) {
      return `
                📞 <strong>Contact Us</strong><br><br>

                <strong>Phone:</strong>
                ${schoolInfo.phone}<br>

                <strong>Email:</strong>
                ${schoolInfo.email}<br>

                <strong>Address:</strong>
                ${schoolInfo.address}
            `;
    }

    /* Principal */

    if (
      text.includes("principal") ||
      text.includes("head") ||
      text.includes("director")
    ) {
      return `
                👩‍🏫 <strong>Principal</strong><br><br>
                Our principal is
                <strong>${schoolInfo.principal}</strong>.
            `;
    }

    /* Students */

    if (text.includes("student") || text.includes("students")) {
      return `
                👨‍🎓 <strong>Students</strong><br><br>
                ${schoolInfo.students}
            `;
    }

    /* Teachers */

    if (
      text.includes("teacher") ||
      text.includes("teachers") ||
      text.includes("staff") ||
      text.includes("faculty")
    ) {
      return `
                👩‍🏫 <strong>Faculty & Staff</strong><br><br>
                ${schoolInfo.teachers}
            `;
    }

    /* About school */

    if (
      text.includes("about") ||
      text.includes("school") ||
      text.includes("janakalyan")
    ) {
      return `
                🏫 <strong>${schoolInfo.name}</strong><br><br>

                Janakalyan Primary School is focused on
                quality education, strong values, holistic
                development and a safe learning environment.
                <br><br>
                We have more than
                <strong>${schoolInfo.experience}</strong>
            `;
    }

    /* Thank you */

    if (text.includes("thank") || text.includes("thanks")) {
      return `
                You're very welcome! 😊<br><br>
                If you have any other questions about the
                school, feel free to ask.
            `;
    }

    /* Default response */

    return `
            I'm here to help with information about
            <strong>${schoolInfo.name}</strong>.

            <br><br>

            You can ask me about:

            <br><br>

            📋 Admissions<br>
            📚 Courses<br>
            🏫 Facilities<br>
            🕒 School timings<br>
            💰 Fees<br>
            📞 Contact information<br>
            👩‍🏫 Faculty
        `;
  }

  /* -----------------------------------------------------
       ADD CHAT MESSAGE
    ----------------------------------------------------- */

  function addMessage(message, type = "bot") {
    if (!chatMessages) {
      return;
    }

    const wrapper = document.createElement("div");

    wrapper.className = type === "user" ? "msg user" : "msg";

    if (type === "bot") {
      const avatar = document.createElement("div");

      avatar.className = "msg-avatar";

      avatar.textContent = "🏫";

      wrapper.appendChild(avatar);
    }

    const bubble = document.createElement("div");

    bubble.className = "msg-bubble";

    bubble.innerHTML = message;

    wrapper.appendChild(bubble);

    chatMessages.appendChild(wrapper);

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  /* -----------------------------------------------------
       TYPING INDICATOR
    ----------------------------------------------------- */

  function showTyping() {
    if (!chatMessages) {
      return null;
    }

    const wrapper = document.createElement("div");

    wrapper.className = "msg";
    wrapper.id = "typingMessage";

    const avatar = document.createElement("div");

    avatar.className = "msg-avatar";

    avatar.textContent = "🏫";

    const indicator = document.createElement("div");

    indicator.className = "typing-indicator";

    indicator.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;

    wrapper.appendChild(avatar);
    wrapper.appendChild(indicator);

    chatMessages.appendChild(wrapper);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    return wrapper;
  }

  function removeTyping() {
    const typing = document.getElementById("typingMessage");

    if (typing) {
      typing.remove();
    }
  }

  /* -----------------------------------------------------
       SEND CHAT MESSAGE
    ----------------------------------------------------- */

  function sendChatMessage() {
    if (!chatInput) {
      return;
    }

    const message = chatInput.value.trim();

    if (!message) {
      return;
    }

    addMessage(escapeHTML(message), "user");

    chatInput.value = "";

    const typing = showTyping();

    setTimeout(() => {
      if (typing) {
        removeTyping();
      }

      const response = getBotResponse(message);

      addMessage(response, "bot");
    }, 600);
  }

  /* -----------------------------------------------------
       HTML ESCAPE
    ----------------------------------------------------- */

  function escapeHTML(text) {
    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
  }

  /* -----------------------------------------------------
       OPEN CHAT
    ----------------------------------------------------- */

  function openChat() {
    if (!chatWindow) {
      return;
    }

    chatWindow.hidden = false;

    if (chatToggle) {
      chatToggle.setAttribute("aria-expanded", "true");
    }

    if (openIcon) {
      openIcon.style.display = "none";
    }

    if (closeIcon) {
      closeIcon.style.display = "inline";
    }

    if (chatBadge) {
      chatBadge.classList.add("hidden");
    }

    if (!chatInitialized) {
      addMessage(`
                Hello! 👋<br><br>

                Welcome to
                <strong>${schoolInfo.name}</strong>.

                I'm the school assistant.
                How can I help you?
            `);

      chatInitialized = true;
    }

    setTimeout(() => {
      if (chatInput) {
        chatInput.focus();
      }
    }, 100);
  }

  /* -----------------------------------------------------
       CLOSE CHAT
    ----------------------------------------------------- */

  function closeChat() {
    if (!chatWindow) {
      return;
    }

    chatWindow.hidden = true;

    if (chatToggle) {
      chatToggle.setAttribute("aria-expanded", "false");
    }

    if (openIcon) {
      openIcon.style.display = "inline";
    }

    if (closeIcon) {
      closeIcon.style.display = "none";
    }
  }

  /* -----------------------------------------------------
       CHAT EVENT LISTENERS
    ----------------------------------------------------- */

  if (chatToggle) {
    chatToggle.addEventListener("click", () => {
      if (chatWindow.hidden) {
        openChat();
      } else {
        closeChat();
      }
    });
  }

  if (chatClose) {
    chatClose.addEventListener("click", closeChat);
  }

  if (chatSend) {
    chatSend.addEventListener("click", sendChatMessage);
  }

  if (chatInput) {
    chatInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();

        sendChatMessage();
      }
    });
  }

  /* -----------------------------------------------------
       QUICK REPLIES
    ----------------------------------------------------- */

  const quickReplies = document.querySelectorAll(".quick-reply");

  quickReplies.forEach((button) => {
    button.addEventListener("click", () => {
      const message = button.dataset.msg;

      if (!message) {
        return;
      }

      if (chatInput) {
        chatInput.value = message;
      }

      sendChatMessage();
    });
  });

  /* -----------------------------------------------------
       CLOSE CHAT WITH ESCAPE
    ----------------------------------------------------- */

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && chatWindow && !chatWindow.hidden) {
      closeChat();
    }
  });

  /* -----------------------------------------------------
       SMOOTH ANCHOR SCROLLING
    ----------------------------------------------------- */

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetID = anchor.getAttribute("href");

      if (!targetID || targetID === "#") {
        return;
      }

      const target = document.querySelector(targetID);

      if (!target) {
        return;
      }

      event.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;

      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY - headerHeight - 10;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });

  /* -----------------------------------------------------
       INITIAL STATE
    ----------------------------------------------------- */

  handleScroll();
});