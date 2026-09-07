const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

let ticking = false;
function onScroll() {
  const scrollY = window.scrollY;
  navbar.classList.toggle("scrolled", scrollY > 24);
  backToTop.classList.toggle("visible", scrollY > 500);
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (docHeight > 0 ? (scrollY / docHeight) * 100 : 0) + "%";
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });
onScroll();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

hamburger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

// Active nav via IntersectionObserver (more reliable than scroll math)
const navAnchors = [...navLinks.querySelectorAll("a")];
const sectionMap = new Map();
navAnchors.forEach((a) => {
  const sec = document.querySelector(a.getAttribute("href"));
  if (sec) sectionMap.set(sec.id, a);
});
const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => a.classList.remove("active"));
        const link = sectionMap.get(entry.target.id);
        if (link) link.classList.add("active");
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
);
document.querySelectorAll("main section[id]").forEach((s) => activeObserver.observe(s));

// Typing effect
const roles = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "Backend Engineer",
  "Competitive Programmer"
];
const typingEl = document.getElementById("typing");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

(function typeLoop() {
  if (!typingEl) return;
  const current = roles[roleIndex];
  if (!deleting) {
    typingEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      return setTimeout(typeLoop, 1800);
    }
  } else {
    typingEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      return setTimeout(typeLoop, 400);
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 85);
})();

// Reveal on scroll
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = Math.min((i % 4) * 70, 210) + "ms";
  revealObserver.observe(el);
});

// Counters
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1600;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".counter").forEach((el) => counterObserver.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form -> opens mail client with prefilled message
const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim() || `Portfolio inquiry from ${name}`;
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      formNote.textContent = "Please fill in your name, email, and message.";
      formNote.style.color = "#ff8a8a";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formNote.textContent = "Please enter a valid email address.";
      formNote.style.color = "#ff8a8a";
      return;
    }
    const body = encodeURIComponent(`Hi Aryan,\n\n${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:aryan.23cse377@rtu.ac.in?subject=${encodeURIComponent(subject)}&body=${body}`;
    formNote.textContent = "Opening your email app… I'll get back to you soon!";
    formNote.style.color = "#3ee6c4";
    form.reset();
  });
}
