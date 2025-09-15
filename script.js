// ===== Init AOS =====
AOS.init({ duration: 1200, once: true });

// ===== Hamburger Menu =====
const hamburger = document.getElementById("hamburger");
const navLinksMenu = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
    const expanded = hamburger.getAttribute("aria-expanded") === "true";
    hamburger.setAttribute("aria-expanded", String(!expanded));
    navLinksMenu.classList.toggle("active");
});

// ===== Navbar Scroll Effect =====
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ===== Smooth Scroll for Anchors =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
        navLinksMenu.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
    });
});

// ===== Back-to-Top Button =====
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 200);
});
backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Hero Track Button =====
document.getElementById("trackBtn").addEventListener("click", () => {
    document.getElementById("tracking").scrollIntoView({ behavior: "smooth" });
});

// ===== WhatsApp Contact =====
const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");

contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        contactFeedback.textContent = "❌ Please fill in all fields.";
        contactFeedback.style.color = "red";
        return;
    }

    const url = `https://wa.me/2348036090618?text=${encodeURIComponent(
        `Hello, my name is ${name}, Email: ${email}. Message: ${message}`
    )}`;
    window.open(url, "_blank");

    contactFeedback.textContent = "✅ Message sent via WhatsApp!";
    contactFeedback.style.color = "green";
    contactForm.reset();
});

// ===== FAQ Accordion =====
document.querySelectorAll(".faq-item").forEach(item => {
    const btn = item.querySelector(".faq-question");
    const icon = btn.querySelector(".icon");

    btn.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all
        document.querySelectorAll(".faq-item").forEach(i => {
            i.classList.remove("active");
            i.querySelector(".faq-question").setAttribute("aria-expanded", "false");
            i.querySelector(".icon").textContent = "+";
        });

        // Toggle current
        if (!isActive) {
            item.classList.add("active");
            btn.setAttribute("aria-expanded", "true");
            icon.textContent = "–";
        }
    });
});

// ===== Swiper Initialization =====
new Swiper(".mySwiper", {
    loop: true,
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: { rotate: 20, stretch: 0, depth: 100, modifier: 1, slideShadows: true },
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }
});

// ===== Tracking Simulation =====
const trackingForm = document.getElementById("trackingForm");
const trackingResult = document.getElementById("trackingResult");

trackingForm.addEventListener("submit", e => {
    e.preventDefault();
    const trackingID = document.getElementById("trackingID").value.trim();
    if (!trackingID) {
        trackingResult.textContent = "❌ Please enter a valid Tracking ID.";
        return;
    }

    const statuses = [
        "📦 Shipment created",
        "🚚 In transit",
        "✈️ Loaded internationally",
        "🛃 Customs clearance",
        "🚛 Out for delivery",
        "✅ Delivered"
    ];

    trackingResult.textContent = "⏳ Checking status...";
    setTimeout(() => {
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        trackingResult.textContent = `Tracking ID: ${trackingID} → ${randomStatus}`;
    }, 1000);
});

// ===== Hero Canvas Animation =====
const canvas = document.getElementById("heroCanvas");
const ctx = canvas.getContext("2d");
let circles = [];

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    circles = [];
    for (let i = 0; i < 25; i++) {
        circles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 40 + 10,
            dx: (Math.random() - 0.5) * 0.4,
            dy: (Math.random() - 0.5) * 0.4,
            color: `rgba(255,255,255,${Math.random() * 0.2})`
        });
    }
}
initCanvas();

function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    circles.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
        ctx.fillStyle = c.color;
        ctx.fill();
        c.x += c.dx;
        c.y += c.dy;
        if (c.x < 0 || c.x > canvas.width) c.dx *= -1;
        if (c.y < 0 || c.y > canvas.height) c.dy *= -1;
    });
}

// Limit to ~30 FPS for performance
setInterval(animateCanvas, 33);

window.addEventListener("resize", initCanvas);
