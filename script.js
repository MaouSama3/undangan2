/* ============================================================
   PREMIUM DIGITAL WEDDING INVITATION — JAVASCRIPT
   Features: URL params, countdown, RSVP localStorage, music,
             animations, particles, loading screen
   ============================================================ */

(function () {
  "use strict";

  // ===================== CONFIG =====================
  const CONFIG = {
    // Tanggal acara (format: YYYY-MM-DDTHH:MM:SS)
    eventDate: "2025-02-15T08:00:00",
    // Key localStorage
    storageKey: "wedding_rsvp_data",
    // Loading duration (ms)
    loadingDuration: 2500,
  };

  // ===================== DOM REFERENCES =====================
  const DOM = {
    loadingScreen: document.getElementById("loading-screen"),
    cover: document.getElementById("cover"),
    mainContent: document.getElementById("main-content"),
    guestName: document.getElementById("guest-name"),
    openBtn: document.getElementById("open-invitation"),
    musicToggle: document.getElementById("music-toggle"),
    bgMusic: document.getElementById("bg-music"),
    countdownDays: document.getElementById("cd-days"),
    countdownHours: document.getElementById("cd-hours"),
    countdownMinutes: document.getElementById("cd-minutes"),
    countdownSeconds: document.getElementById("cd-seconds"),
    rsvpForm: document.getElementById("rsvp-form"),
    messagesList: document.getElementById("messages-list"),
    coverParticles: document.getElementById("cover-particles"),
  };

  // ===================== LOADING SCREEN =====================
  function initLoadingScreen() {
    setTimeout(() => {
      DOM.loadingScreen.classList.add("fade-out");
      DOM.cover.classList.add("visible");
      // Allow scroll after loading
      document.body.classList.remove("no-scroll");
      setTimeout(() => {
        DOM.loadingScreen.style.display = "none";
      }, 800);
    }, CONFIG.loadingDuration);
  }

  // ===================== URL PARAMETER (?to=Nama) =====================
  function initGuestName() {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("to");
    if (guest && guest.trim() !== "") {
      DOM.guestName.textContent = guest.trim();
    }
  }

  // ===================== COVER OPEN =====================
  function initOpenInvitation() {
    DOM.openBtn.addEventListener("click", () => {
      // Play music
      playMusic();

      // Animate cover out
      DOM.cover.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      DOM.cover.style.opacity = "0";
      DOM.cover.style.transform = "scale(1.05)";

      setTimeout(() => {
        DOM.cover.style.display = "none";
        DOM.mainContent.classList.remove("hidden");

        // Trigger reveal
        requestAnimationFrame(() => {
          DOM.mainContent.classList.add("visible");
          initScrollReveal();
        });

        // Show music button
        DOM.musicToggle.classList.remove("hidden");

        // Smooth scroll to top
        window.scrollTo(0, 0);
      }, 800);
    });
  }

  // ===================== MUSIC CONTROL =====================
  function playMusic() {
    DOM.bgMusic.volume = 0.4;
    DOM.bgMusic.play().catch(() => {
      // Autoplay blocked — user will need to interact again
      console.log("Autoplay blocked, waiting for interaction");
    });
    DOM.musicToggle.classList.add("playing");
  }

  function toggleMusic() {
    if (DOM.bgMusic.paused) {
      DOM.bgMusic.play().catch(() => {});
      DOM.musicToggle.classList.add("playing");
    } else {
      DOM.bgMusic.pause();
      DOM.musicToggle.classList.remove("playing");
    }
  }

  function initMusicToggle() {
    DOM.musicToggle.addEventListener("click", toggleMusic);
  }

  // ===================== COUNTDOWN TIMER =====================
  function updateCountdown() {
    const now = new Date().getTime();
    const target = new Date(CONFIG.eventDate).getTime();
    const diff = target - now;

    if (diff <= 0) {
      DOM.countdownDays.textContent = "00";
      DOM.countdownHours.textContent = "00";
      DOM.countdownMinutes.textContent = "00";
      DOM.countdownSeconds.textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    DOM.countdownDays.textContent = String(days).padStart(2, "0");
    DOM.countdownHours.textContent = String(hours).padStart(2, "0");
    DOM.countdownMinutes.textContent = String(minutes).padStart(2, "0");
    DOM.countdownSeconds.textContent = String(seconds).padStart(2, "0");
  }

  function initCountdown() {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ===================== SCROLL REVEAL (Intersection Observer) =====================
  function initScrollReveal() {
    const revealElements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-delay") || 0;
            setTimeout(() => {
              entry.target.classList.add("revealed");
            }, parseInt(delay));
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // ===================== PARALLAX EFFECT =====================
  function initParallax() {
    const heroBg = document.querySelector(".hero-bg");

    window.addEventListener(
      "scroll",
      () => {
        if (!heroBg) return;
        const scrolled = window.pageYOffset;
        const heroSection = document.getElementById("hero");
        const rect = heroSection.getBoundingClientRect();

        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const speed = 0.3;
          heroBg.style.transform = `scale(1.05) translateY(${scrolled * speed}px)`;
        }
      },
      { passive: true },
    );
  }

  // ===================== PARTICLES =====================
  function initParticles() {
    const container = DOM.coverParticles;
    if (!container) return;

    const count = window.innerWidth < 768 ? 15 : 30;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");
      particle.style.left = Math.random() * 100 + "%";
      particle.style.animationDuration = Math.random() * 8 + 6 + "s";
      particle.style.animationDelay = Math.random() * 10 + "s";
      particle.style.width = Math.random() * 3 + 1 + "px";
      particle.style.height = particle.style.width;
      particle.style.opacity = Math.random() * 0.5 + 0.2;
      container.appendChild(particle);
    }
  }

  // ===================== RSVP — LOCAL STORAGE =====================
  function getRSVPData() {
    try {
      const data = localStorage.getItem(CONFIG.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Error reading localStorage:", e);
      return [];
    }
  }

  function saveRSVPData(data) {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(data));
    } catch (e) {
      console.error("Error saving to localStorage:", e);
    }
  }

  function addRSVPEntry(entry) {
    const data = getRSVPData();
    data.unshift(entry); // newest first
    saveRSVPData(data);
    renderMessages();
  }

  // ===================== RSVP — RENDER MESSAGES =====================
  function renderMessages() {
    const data = getRSVPData();

    if (data.length === 0) {
      DOM.messagesList.innerHTML = `
        <div class="message-empty">
          <p>Belum ada ucapan. Jadilah yang pertama!</p>
        </div>
      `;
      return;
    }

    DOM.messagesList.innerHTML = data
      .map((entry) => {
        const badgeClass =
          entry.attendance === "hadir" ? "hadir" : "tidak-hadir";
        const badgeText =
          entry.attendance === "hadir" ? "✓ Hadir" : "✗ Tidak Hadir";
        const countText =
          entry.count > 1 ? `${entry.count} orang` : `${entry.count} orang`;
        const dateStr = formatDate(entry.timestamp);

        return `
          <div class="message-card">
            <div class="message-header">
              <span class="message-name">${escapeHtml(entry.name)}</span>
              <span class="message-badge ${badgeClass}">${badgeText}</span>
            </div>
            <div class="message-meta">
              <span class="message-count">👥 ${countText}</span>
              <span class="message-date">${dateStr}</span>
            </div>
            ${entry.message ? `<p class="message-text">"${escapeHtml(entry.message)}"</p>` : ""}
          </div>
        `;
      })
      .join("");
  }

  function formatDate(timestamp) {
    const date = new Date(timestamp);
    const options = {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return date.toLocaleDateString("id-ID", options);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // ===================== RSVP — FORM VALIDATION & SUBMIT =====================
  function initRSVPForm() {
    DOM.rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();

      const name = DOM.rsvpForm
        .querySelector('input[name="name"]')
        .value.trim();
      const count = DOM.rsvpForm.querySelector('select[name="count"]').value;
      const attendance = DOM.rsvpForm.querySelector(
        'input[name="attendance"]:checked',
      );
      const message = DOM.rsvpForm
        .querySelector('textarea[name="message"]')
        .value.trim();

      let isValid = true;

      if (!name) {
        showError("error-name");
        isValid = false;
      }

      if (!count) {
        showError("error-count");
        isValid = false;
      }

      if (!attendance) {
        showError("error-attendance");
        isValid = false;
      }

      if (!isValid) return;

      const entry = {
        id: Date.now(),
        name,
        count: parseInt(count),
        attendance: attendance.value,
        message,
        timestamp: new Date().toISOString(),
      };

      addRSVPEntry(entry);
      DOM.rsvpForm.reset();
      showNotification("Ucapan berhasil dikirim! Terima kasih 💛", "success");
    });
  }

  function showError(errorId) {
    const el = document.getElementById(errorId);
    if (el) el.classList.add("show");
  }

  function clearErrors() {
    document.querySelectorAll(".form-error").forEach((el) => {
      el.classList.remove("show");
    });
  }

  // ===================== NOTIFICATION =====================
  function showNotification(message, type = "success") {
    // Remove existing
    const existing = document.querySelector(".notification");
    if (existing) existing.remove();

    const notif = document.createElement("div");
    notif.className = `notification ${type}`;
    notif.textContent = message;
    document.body.appendChild(notif);

    // Trigger animation
    requestAnimationFrame(() => {
      notif.classList.add("show");
    });

    // Auto remove
    setTimeout(() => {
      notif.classList.remove("show");
      setTimeout(() => notif.remove(), 500);
    }, 3500);
  }

  // ===================== INIT =====================
  function init() {
    // Prevent scroll during loading
    document.body.classList.add("no-scroll");

    initLoadingScreen();
    initGuestName();
    initOpenInvitation();
    initMusicToggle();
    initCountdown();
    initParallax();
    initParticles();
    initRSVPForm();
    renderMessages();
  }

  // Start when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
