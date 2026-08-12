/**
 * ================================================
 *  JANAKALYAN PRIMARY SCHOOL — Main JavaScript
 * ================================================
 *
 * EMAIL SETUP INSTRUCTIONS (EmailJS — Free):
 * --------------------------------------------------
 * This form uses EmailJS to send real emails without
 * a server. To activate it:
 *
 * 1. Create a FREE account at https://www.emailjs.com/
 * 2. Go to "Email Services" → Add New Service (e.g. Gmail)
 *    - Copy your  SERVICE_ID
 * 3. Go to "Email Templates" → Create New Template
 *    - Use these variables in the template body:
 *        From:    {{name}} ({{email}})
 *        Phone:   {{phone}}
 *        Topic:   {{subject}}
 *        Message: {{message}}
 *    - Copy your  TEMPLATE_ID
 * 4. Go to Account → API Keys → copy your PUBLIC_KEY
 * 5. Replace the three placeholder strings below with
 *    your actual IDs and the form will send live emails.
 * ================================================
 */

const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';    // ← replace this
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';    // ← replace this
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';   // ← replace this

// Detect if EmailJS has been configured
const EMAIL_CONFIGURED =
    EMAILJS_PUBLIC_KEY  !== 'YOUR_PUBLIC_KEY'  &&
    EMAILJS_SERVICE_ID  !== 'YOUR_SERVICE_ID'  &&
    EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID';

/* ============================================================
   PAGE LOADER
   ============================================================ */
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
    }, 1900);
});

/* ============================================================
   DOMContentLoaded — main init
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

    // Initialise EmailJS if configured
    if (EMAIL_CONFIGURED && typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    /* ----------------------------------------------------------
       STICKY HEADER — add class when scrolled
    ---------------------------------------------------------- */
    const header = document.getElementById('site-header');
    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
        updateBackToTop();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ----------------------------------------------------------
       MOBILE NAV TOGGLE
    ---------------------------------------------------------- */
    const navToggle = document.getElementById('nav-toggle');
    const nav       = document.getElementById('nav');
    const spans     = navToggle.querySelectorAll('span');

    const openNav = () => {
        nav.classList.add('open');
        navToggle.setAttribute('aria-expanded', 'true');
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    };

    const closeNav = () => {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    };

    navToggle.addEventListener('click', () => {
        nav.classList.contains('open') ? closeNav() : openNav();
    });

    // Close on link click
    nav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeNav);
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!header.contains(e.target)) closeNav();
    });

    /* ----------------------------------------------------------
       ACTIVE NAV LINK — Intersection Observer
    ---------------------------------------------------------- */
    const navLinks  = document.querySelectorAll('.nav-link');
    const sections  = document.querySelectorAll('section[id]');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(l => l.classList.remove('active'));
                const active = nav.querySelector(`.nav-link[href="#${entry.target.id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { threshold: 0.35, rootMargin: '-72px 0px -30% 0px' });

    sections.forEach(s => sectionObserver.observe(s));

    /* ----------------------------------------------------------
       REVEAL ON SCROLL — Intersection Observer
    ---------------------------------------------------------- */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                // Stagger children in the same batch
                const siblings = entry.target.parentElement ?
                    Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')) : [];
                const i = siblings.indexOf(entry.target);
                entry.target.style.transitionDelay = `${Math.max(0, i) * 0.08}s`;
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    /* ----------------------------------------------------------
       COUNTER ANIMATION — runs once when element enters view
    ---------------------------------------------------------- */
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

    function animateCounter(el) {
        const target   = parseInt(el.getAttribute('data-target'), 10);
        const duration = 2000;    // ms
        const fps      = 60;
        const steps    = Math.round(duration / (1000 / fps));
        const increment = target / steps;
        let current    = 0;
        let frame      = 0;

        const tick = () => {
            frame++;
            current += increment;
            if (frame >= steps || current >= target) {
                el.textContent = target.toLocaleString('en-IN');
            } else {
                el.textContent = Math.floor(current).toLocaleString('en-IN');
                requestAnimationFrame(tick);
            }
        };
        requestAnimationFrame(tick);
    }

    /* ----------------------------------------------------------
       SMOOTH SCROLL for anchor links (respects header height)
    ---------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href   = this.getAttribute('href');
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const offset = 72; // header height
            const top    = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    /* ----------------------------------------------------------
       BACK TO TOP BUTTON
    ---------------------------------------------------------- */
    const backToTop = document.getElementById('backToTop');

    function updateBackToTop() {
        if (!backToTop) return;
        backToTop.classList.toggle('visible', window.scrollY > 450);
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ----------------------------------------------------------
       CONTACT FORM — Validation + EmailJS / Demo Mode
    ---------------------------------------------------------- */
    const form       = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn  = document.getElementById('submitBtn');

    if (!form) return;

    const btnText    = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Reset status
        setStatus('', '');

        // Gather values
        const name    = form.name.value.trim();
        const email   = form.email.value.trim();
        const phone   = form.phone ? form.phone.value.trim() : '';
        const subject = form.subject.value;
        const message = form.message.value.trim();

        // --- Validation ---
        if (!name) {
            return setStatus('error', '⚠️ Please enter your full name.');
        }
        if (!email || !emailRegex.test(email)) {
            return setStatus('error', '⚠️ Please enter a valid email address.');
        }
        if (!subject) {
            return setStatus('error', '⚠️ Please select a topic.');
        }
        if (!message || message.length < 10) {
            return setStatus('error', '⚠️ Please write a message (at least 10 characters).');
        }

        // --- Loading state ---
        setLoading(true);

        try {
            if (EMAIL_CONFIGURED && typeof emailjs !== 'undefined') {
                // ---- LIVE MODE: send via EmailJS ----
                await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
                setStatus(
                    'success',
                    `✅ Thank you, ${name}! Your message has been sent successfully. We will get back to you within 24 hours.`
                );
            } else {
                // ---- DEMO MODE: simulate send ----
                await simulateSend(1600);
                setStatus(
                    'success',
                    `✅ Thank you, ${name}! Your message has been received (Demo Mode — configure EmailJS to enable live emails). We'll be in touch within 24 hours.`
                );
            }
            form.reset();
        } catch (err) {
            console.error('Email send error:', err);
            setStatus(
                'error',
                '❌ Sorry, something went wrong while sending your message. Please try again or call us directly at +91 98765 43210.'
            );
        } finally {
            setLoading(false);
        }
    });

    /** Show/hide loading state on the submit button */
    function setLoading(loading) {
        submitBtn.disabled      = loading;
        btnText.style.display   = loading ? 'none'   : 'inline';
        btnSpinner.style.display = loading ? 'inline' : 'none';
    }

    /** Set form status message */
    function setStatus(type, message) {
        if (!type) {
            formStatus.className   = 'form-status';
            formStatus.textContent = '';
            return;
        }
        formStatus.className   = `form-status ${type}`;
        formStatus.textContent = message;
        // Scroll into view gently
        setTimeout(() => formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
    }

    /** Simulate an async operation (demo mode) */
    function simulateSend(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /* ----------------------------------------------------------
       LIFE SECTION — hover labels (fallback for touch devices)
    ---------------------------------------------------------- */
    document.querySelectorAll('.life-card').forEach(card => {
        card.addEventListener('touchstart', () => {
            const label = card.querySelector('.life-label');
            if (label) {
                label.style.opacity   = '1';
                label.style.transform = 'translateY(0)';
            }
        }, { passive: true });
    });

}); // end DOMContentLoaded


/* ============================================================
   JPS AI CHATBOT ENGINE
   ============================================================ */
(function () {

    /* ----------------------------------------------------------
       KNOWLEDGE BASE — School Q&A
       Each entry: { patterns: [keywords], response: string }
    ---------------------------------------------------------- */
    const KB = [
        {
            patterns: ['admission', 'admit', 'enroll', 'enrol', 'join', 'apply', 'registration', 'register', 'intake', 'new student'],
            response: `📋 <strong>Admissions at JPS</strong><br><br>
We welcome students from Nursery to Grade 8! Here's how to apply:<br><br>
• Visit the school office (Mon–Sat, 8 AM – 4 PM)<br>
• Submit: Birth certificate, previous marksheet, passport photos<br>
• Attend a brief interaction session with our coordinator<br>
• Admission forms are available at the office or call <strong>+91 98765 43211</strong><br><br>
📌 <em>Admissions are currently OPEN for 2026–27!</em>`
        },
        {
            patterns: ['fee', 'fees', 'cost', 'charge', 'tuition', 'price', 'how much', 'payment', 'scholarship'],
            response: `💰 <strong>Fee Structure</strong><br><br>
Our fees are affordable and transparent:<br><br>
• <strong>Nursery – KG:</strong> ₹1,200/month<br>
• <strong>Grade I – IV:</strong> ₹1,500/month<br>
• <strong>Grade V – VIII:</strong> ₹1,800/month<br>
• One-time admission fee: ₹3,000<br><br>
🎓 <em>Merit scholarships available for deserving students.</em><br>
For exact fee breakdowns, please contact our office at <strong>+91 98765 43210</strong>.`
        },
        {
            patterns: ['time', 'timing', 'hour', 'schedule', 'when', 'open', 'school start', 'school end', 'morning', 'afternoon'],
            response: `🕒 <strong>School Timings</strong><br><br>
• <strong>School Hours:</strong> 8:00 AM – 2:30 PM<br>
• <strong>Office Hours:</strong> 8:00 AM – 4:00 PM<br>
• <strong>Days:</strong> Monday to Saturday<br>
• <strong>Sunday:</strong> Closed<br><br>
🔔 Assembly begins at <strong>8:00 AM sharp</strong>. Students are expected to arrive by 7:50 AM.`
        },
        {
            patterns: ['course', 'class', 'subject', 'program', 'curriculum', 'grade', 'syllabus', 'study', 'learn', 'nursery', 'kg', 'kindergarten', 'primary'],
            response: `📚 <strong>Our Academic Programs</strong><br><br>
We offer 6 comprehensive programs:<br><br>
🌸 <strong>Pre-Primary (Nursery–KG)</strong> – Ages 3–5<br>
📖 <strong>Primary Classes (I–IV)</strong> – Core academics<br>
🔬 <strong>Upper Primary (V–VIII)</strong> – Advanced learning<br>
🎨 <strong>Arts & Co-Curricular</strong> – All grades<br>
💻 <strong>Digital Literacy</strong> – Grades III–VIII<br>
🏃 <strong>Sports & PE</strong> – All grades<br><br>
All programs follow the NCERT curriculum with activity-based learning!`
        },
        {
            patterns: ['teacher', 'faculty', 'staff', 'principal', 'educator', 'professor', 'sir', 'madam', 'sunita', 'rajesh', 'priya', 'anil', 'meena', 'suresh'],
            response: `👩‍🏫 <strong>Our Faculty</strong><br><br>
We have <strong>45+ qualified educators</strong>:<br><br>
• 👩‍💼 <strong>Dr. Sunita Sharma</strong> – Principal (Ph.D, 22 yrs exp.)<br>
• 👨‍🏫 <strong>Mr. Rajesh Patil</strong> – Vice Principal & Math Head<br>
• 👩‍🏫 <strong>Ms. Priya Desai</strong> – English Department Head<br>
• 👨‍🔬 <strong>Mr. Anil Kumar</strong> – Senior Science Teacher<br>
• 👩‍🍼 <strong>Ms. Meena Joshi</strong> – Pre-Primary Coordinator<br>
• 🏃 <strong>Mr. Suresh Naik</strong> – Sports & PE Teacher<br><br>
All our teachers are certified professionals with years of experience!`
        },
        {
            patterns: ['contact', 'phone', 'call', 'reach', 'number', 'email', 'address', 'location', 'where', 'situated', 'find'],
            response: `📞 <strong>Contact Janakalyan School</strong><br><br>
📍 <strong>Address:</strong> 123 School Road, Janakalyan Nagar, Maharashtra – 400001<br><br>
📞 <strong>Phone:</strong><br>
&nbsp;&nbsp;• Office: +91 98765 43210<br>
&nbsp;&nbsp;• Admissions: +91 98765 43211<br><br>
✉️ <strong>Email:</strong><br>
&nbsp;&nbsp;• info@janakalyanschool.edu<br>
&nbsp;&nbsp;• admissions@janakalyanschool.edu<br><br>
🕒 <strong>Office Hours:</strong> Mon–Sat, 8 AM – 4 PM`
        },
        {
            patterns: ['sport', 'cricket', 'football', 'kabaddi', 'athletics', 'yoga', 'game', 'playground', 'physical', 'pe'],
            response: `🏃 <strong>Sports & Physical Education</strong><br><br>
We take sports seriously at JPS! We offer:<br><br>
🏏 Cricket & Football<br>
🤼 Kabaddi & Kho-Kho<br>
🏃 Athletics & Track events<br>
🧘 Yoga & Wellness sessions<br><br>
Our dedicated PE teacher <strong>Mr. Suresh Naik</strong> (NIS Certified) coaches students regularly. We have a well-maintained sports ground on campus!`
        },
        {
            patterns: ['art', 'music', 'dance', 'craft', 'draw', 'paint', 'sing', 'drama', 'culture', 'creative', 'activity', 'robotics', 'stem', 'club'],
            response: `🎨 <strong>Arts & Co-Curricular Activities</strong><br><br>
We nurture creativity through:<br><br>
🖌️ Visual Arts & Crafts<br>
🎵 Music & Classical Dance<br>
🎭 Drama & Public Speaking<br>
🤖 Robotics & STEM Club<br><br>
These programs run throughout the year for all grades. Annual cultural programs showcase student talent every December!`
        },
        {
            patterns: ['computer', 'digital', 'coding', 'technology', 'laptop', 'lab', 'internet', 'scratch', 'programming'],
            response: `💻 <strong>Digital Literacy Program</strong><br><br>
Our brand-new Smart Computer Lab features:<br><br>
• Computer Fundamentals (Grades III+)<br>
• Scratch Programming & Coding Basics<br>
• MS Office Suite (Word, Excel, PowerPoint)<br>
• Internet Safety & Digital Citizenship<br><br>
🖥️ All classrooms are equipped with Smart Boards for interactive learning!`
        },
        {
            patterns: ['about', 'history', 'founded', 'establish', 'year', 'since', 'school info', 'overview', 'background'],
            response: `🏫 <strong>About Janakalyan Primary School</strong><br><br>
Founded in <strong>1995</strong>, JPS has been a beacon of quality education in our community for nearly 3 decades!<br><br>
📊 Key Facts:<br>
• 850+ enrolled students<br>
• 45+ qualified teachers<br>
• 28+ years of excellence<br>
• 5,000+ proud alumni<br>
• 99% pass rate<br>
• 🏆 Best Primary School, Maharashtra 2024<br><br>
We follow NCERT curriculum with a holistic, child-centered approach.`
        },
        {
            patterns: ['transport', 'bus', 'van', 'pickup', 'drop', 'commute', 'travel'],
            response: `🚌 <strong>School Transport</strong><br><br>
JPS offers a safe and reliable school bus service covering major areas of Janakalyan Nagar and nearby localities.<br><br>
• GPS-tracked vehicles<br>
• Trained and verified drivers<br>
• Female attendant on every bus<br><br>
📞 Contact our transport coordinator at <strong>+91 98765 43210</strong> for routes and availability.`
        },
        {
            patterns: ['uniform', 'dress', 'clothing', 'attire', 'wear'],
            response: `👕 <strong>School Uniform</strong><br><br>
JPS has a neat and comfortable uniform:<br><br>
• <strong>Boys:</strong> Navy blue trousers, white shirt, school tie, black shoes<br>
• <strong>Girls:</strong> Navy blue skirt/salwar, white shirt, school ribbon, black shoes<br>
• <strong>PE Days:</strong> White sports T-shirt and navy blue track pants<br><br>
Uniforms are available at the school office at affordable prices.`
        },
        {
            patterns: ['library', 'book', 'read', 'reading', 'resource'],
            response: `📚 <strong>School Library</strong><br><br>
Our well-stocked library has:<br><br>
• 5,000+ books across all genres<br>
• Age-appropriate reading sections<br>
• Digital resources & e-books<br>
• Quiet study areas<br>
• Weekly reading sessions for all grades<br><br>
Students are encouraged to borrow up to 2 books per week. We believe reading is the foundation of all learning!`
        },
        {
            patterns: ['exam', 'test', 'assessment', 'result', 'marks', 'report', 'grade'],
            response: `📝 <strong>Examinations & Assessment</strong><br><br>
We follow a continuous and comprehensive evaluation system:<br><br>
• <strong>Term I:</strong> April – September<br>
• <strong>Term II:</strong> October – March<br>
• Monthly unit tests throughout the year<br>
• Annual examinations in February–March<br><br>
Report cards are issued at the end of each term. Parent-teacher meetings are held to discuss student progress.`
        },
        {
            patterns: ['safety', 'security', 'cctv', 'safe', 'protect', 'care'],
            response: `🛡️ <strong>Safety & Security</strong><br><br>
The safety of your child is our highest priority:<br><br>
• 24/7 CCTV surveillance across campus<br>
• Trained security staff at all entry points<br>
• Biometric attendance system<br>
• Verified and background-checked staff<br>
• First aid room with trained nurse<br>
• Emergency protocols in place<br><br>
Parents receive real-time notifications for attendance and emergencies.`
        },
        {
            patterns: ['holiday', 'vacation', 'break', 'summer', 'winter', 'festival', 'diwali', 'christmas', 'holi'],
            response: `📅 <strong>School Calendar & Holidays</strong><br><br>
Major holidays include:<br><br>
• <strong>Summer Vacation:</strong> Mid-May to Mid-June<br>
• <strong>Diwali Break:</strong> 5 days<br>
• <strong>Christmas Break:</strong> December 25–31<br>
• All national public holidays are observed<br><br>
The complete annual calendar is available at the school office and is shared with parents at the beginning of each year.`
        },
        {
            patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste', 'greet'],
            response: `👋 <strong>Hello! Welcome to Janakalyan Primary School!</strong><br><br>
I'm the JPS Assistant — I'm here to help you with any questions about our school.<br><br>
You can ask me about:<br>
• 📋 Admissions & enrollment<br>
• 📚 Courses & programs<br>
• 💰 Fee structure<br>
• 👩‍🏫 Faculty & staff<br>
• 📞 Contact details<br><br>
What would you like to know? 😊`
        },
        {
            patterns: ['thank', 'thanks', 'thankyou', 'appreciate', 'great', 'helpful', 'good', 'awesome', 'wonderful'],
            response: `😊 You're most welcome! It's a pleasure to help.<br><br>
If you have more questions about Janakalyan Primary School, feel free to ask anytime!<br><br>
You can also reach us directly at <strong>+91 98765 43210</strong> or visit us Mon–Sat, 8 AM – 4 PM. 🏫`
        },
        {
            patterns: ['bye', 'goodbye', 'see you', 'later', 'cya', 'take care'],
            response: `👋 Goodbye! Thank you for your interest in Janakalyan Primary School.<br><br>
We look forward to welcoming you to our school family! Feel free to return anytime with questions. Have a wonderful day! 🌟`
        },
    ];

    /* Default fallback */
    const FALLBACK = `🤔 I'm not sure about that specific query. Here's how you can get accurate information:<br><br>
📞 <strong>Call us:</strong> +91 98765 43210<br>
✉️ <strong>Email:</strong> info@janakalyanschool.edu<br>
🏫 <strong>Visit:</strong> Mon–Sat, 8 AM – 4 PM<br><br>
Or use the <strong>Contact form</strong> on this page — we reply within 24 hours! You can also try asking me about admissions, fees, timings, or courses.`;

    /* ----------------------------------------------------------
       HELPERS
    ---------------------------------------------------------- */
    function getTime() {
        return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    }

    function findResponse(input) {
        const lower = input.toLowerCase().replace(/[^\w\s]/g, '');
        for (const item of KB) {
            if (item.patterns.some(p => lower.includes(p))) {
                return item.response;
            }
        }
        return FALLBACK;
    }

    /* ----------------------------------------------------------
       DOM REFERENCES
    ---------------------------------------------------------- */
    const toggleBtn   = document.getElementById('chatToggle');
    const chatWindow  = document.getElementById('chatWindow');
    const closeBtn    = document.getElementById('chatClose');
    const messagesEl  = document.getElementById('chatMessages');
    const inputEl     = document.getElementById('chatInput');
    const sendBtn     = document.getElementById('chatSend');
    const badge       = document.getElementById('chatBadge');
    const quickReplies= document.getElementById('quickReplies');
    const openIcon    = toggleBtn.querySelector('.open-icon');
    const closeIcon   = toggleBtn.querySelector('.close-icon');

    if (!toggleBtn || !chatWindow) return;

    let isOpen       = false;
    let typingEl     = null;

    /* ----------------------------------------------------------
       OPEN / CLOSE
    ---------------------------------------------------------- */
    function openChat() {
        isOpen = true;
        chatWindow.removeAttribute('hidden');
        toggleBtn.setAttribute('aria-expanded', 'true');
        openIcon.style.display  = 'none';
        closeIcon.style.display = 'flex';
        badge.classList.add('hidden');
        if (messagesEl.childElementCount === 0) showWelcome();
        setTimeout(() => inputEl.focus(), 350);
    }

    function closeChat() {
        isOpen = false;
        chatWindow.setAttribute('hidden', '');
        toggleBtn.setAttribute('aria-expanded', 'false');
        openIcon.style.display  = 'flex';
        closeIcon.style.display = 'none';
    }

    toggleBtn.addEventListener('click', () => isOpen ? closeChat() : openChat());
    closeBtn.addEventListener('click', closeChat);

    /* ----------------------------------------------------------
       WELCOME MESSAGE
    ---------------------------------------------------------- */
    function showWelcome() {
        const welcome = `👋 <strong>Hi there! I'm the JPS Assistant.</strong><br><br>
I can answer your questions about <strong>Janakalyan Primary School</strong> — admissions, fees, timings, courses, faculty, and more!<br><br>
How can I help you today? 😊`;
        appendBotMessage(welcome);
    }

    /* ----------------------------------------------------------
       APPEND MESSAGES
    ---------------------------------------------------------- */
    function appendUserMessage(text) {
        const div = document.createElement('div');
        div.className = 'msg user';
        div.innerHTML = `
            <div>
                <div class="msg-bubble">${escapeHtml(text)}</div>
                <span class="msg-time">${getTime()}</span>
            </div>`;
        messagesEl.appendChild(div);
        scrollBottom();
    }

    function appendBotMessage(html) {
        const div = document.createElement('div');
        div.className = 'msg bot';
        div.innerHTML = `
            <div class="msg-avatar">🏫</div>
            <div>
                <div class="msg-bubble">${html}</div>
                <span class="msg-time">${getTime()}</span>
            </div>`;
        messagesEl.appendChild(div);
        scrollBottom();
    }

    function showTyping() {
        const wrap = document.createElement('div');
        wrap.className = 'msg bot';
        wrap.id = 'typingWrap';
        wrap.innerHTML = `
            <div class="msg-avatar">🏫</div>
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>`;
        messagesEl.appendChild(wrap);
        scrollBottom();
        return wrap;
    }

    function removeTyping() {
        const el = document.getElementById('typingWrap');
        if (el) el.remove();
    }

    function scrollBottom() {
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    /* ----------------------------------------------------------
       SEND MESSAGE FLOW
    ---------------------------------------------------------- */
    async function sendMessage(text) {
        text = text.trim();
        if (!text) return;

        // Hide quick replies after first interaction
        quickReplies.style.display = 'none';

        appendUserMessage(text);
        inputEl.value = '';
        inputEl.focus();

        // Show typing with a realistic delay (800ms–1500ms)
        const typingDelay = 800 + Math.random() * 700;
        const typeEl = showTyping();

        await new Promise(r => setTimeout(r, typingDelay));

        removeTyping();
        const response = findResponse(text);
        appendBotMessage(response);
    }

    /* ----------------------------------------------------------
       EVENT LISTENERS
    ---------------------------------------------------------- */
    sendBtn.addEventListener('click', () => sendMessage(inputEl.value));

    inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage(inputEl.value);
        }
    });

    // Quick reply buttons
    quickReplies.querySelectorAll('.quick-reply').forEach(btn => {
        btn.addEventListener('click', () => {
            sendMessage(btn.getAttribute('data-msg'));
        });
    });

    // Auto-open after 4 seconds with a welcome nudge (once per session)
    if (!sessionStorage.getItem('jps_chat_shown')) {
        setTimeout(() => {
            if (!isOpen) {
                badge.classList.remove('hidden');
                sessionStorage.setItem('jps_chat_shown', '1');
            }
        }, 4000);
    } else {
        badge.classList.add('hidden');
    }

})(); // end chatbot IIFE

