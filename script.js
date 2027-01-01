document.addEventListener("DOMContentLoaded", function () {
  const loader = document.getElementById("pageLoader");
  const hideLoader = () => loader && loader.classList.add("hidden");
  window.addEventListener("load", hideLoader);
  // Fallback ensures the loader never blocks the page if a third-party asset is slow.
  window.setTimeout(hideLoader, 1800);

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }));
    document.addEventListener("click", event => {
      if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
    });
  }


  // Navigation dropdown for treatment categories
  document.querySelectorAll(".nav-dropdown-toggle").forEach(toggle => {
    toggle.addEventListener("click", () => {
      const dropdown = toggle.closest(".nav-dropdown");
      const isOpen = dropdown.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  });
  document.addEventListener("click", event => {
    document.querySelectorAll(".nav-dropdown.open").forEach(dropdown => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
        dropdown.querySelector(".nav-dropdown-toggle").setAttribute("aria-expanded", "false");
      }
    });
  });
  document.querySelectorAll(".nav-dropdown-menu a").forEach(link => link.addEventListener("click", () => {
    const dropdown = link.closest(".nav-dropdown");
    dropdown.classList.remove("open");
    dropdown.querySelector(".nav-dropdown-toggle").setAttribute("aria-expanded", "false");
    if (mainNav) mainNav.classList.remove("open");
  }));

  // Site search: find matching visible page content and jump to its section.
  const searchToggle = document.getElementById("searchToggle");
  const searchPanel = document.getElementById("siteSearch");
  const searchInput = document.getElementById("siteSearchInput");
  const searchClose = document.getElementById("searchClose");
  const searchMessage = document.getElementById("searchMessage");
  if (searchToggle && searchPanel && searchInput) {
    searchToggle.addEventListener("click", () => {
      const opening = !searchPanel.classList.contains("open");
      searchPanel.classList.toggle("open", opening);
      searchToggle.setAttribute("aria-expanded", String(opening));
      if (opening) searchInput.focus();
    });
    const closeSearch = () => {
      searchPanel.classList.remove("open");
      searchToggle.setAttribute("aria-expanded", "false");
    };
    if (searchClose) searchClose.addEventListener("click", closeSearch);
    searchPanel.addEventListener("submit", event => {
      event.preventDefault();
      const term = searchInput.value.trim().toLowerCase();
      if (!term) {
        searchMessage.textContent = "Type a treatment, doctor, hospital or topic to search.";
        return;
      }
      const candidates = [...document.querySelectorAll("main h1, main h2, main h3, main p, main li, .doctor-card, .hospital-card, .footer-column a")];
      const match = candidates.find(element => element.textContent.toLowerCase().includes(term));
      if (match) {
        const section = match.closest("section, article") || match;
        section.scrollIntoView({behavior:"smooth", block:"center"});
        searchMessage.textContent = "Showing the best matching result for “" + searchInput.value.trim() + "”.";
      } else {
        searchMessage.textContent = "No match found. Try knee, hip, spine, heart, cancer, doctor, India, UAE, Turkey or Thailand.";
      }
    });
  }

  // Enforce exactly ten numeric digits in the phone field.
  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
    });
  }

  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
      const icon = button.querySelector("i");
      if (icon) icon.className = isOpen ? "fa-solid fa-minus" : "fa-solid fa-plus";
    });
  });

  const form = document.getElementById("enquiryForm");
  const feedback = document.getElementById("formFeedback");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      feedback.textContent = "Thank you! Your enquiry details have been received in this demo.";
      form.reset();
    });
  }

  if (window.jQuery && jQuery.fn.owlCarousel) {
    $(".stories-carousel").owlCarousel({
      loop: true, margin: 18, nav: false, dots: true, autoplay: true, autoplayTimeout: 5000,
      autoplayHoverPause: true, lazyLoad: true, responsive: {0:{items:1},600:{items:2},900:{items:2}}
    });
    $(".doctor-carousel").owlCarousel({
      loop: true, margin: 22, nav: false, dots: true, autoplay: true, autoplayTimeout: 4200,
      autoplayHoverPause: true, lazyLoad: true, responsive: {0:{items:2},600:{items:3},900:{items:3}}
    });
    $(".hospital-carousel").owlCarousel({
      loop: true, margin: 18, nav: false, dots: true, autoplay: true, autoplayTimeout: 4500,
      autoplayHoverPause: true, lazyLoad: true, responsive: {0:{items:1},480:{items:2},760:{items:3}}
    });
  }


  // Patient story video popup
  const videoModal = document.getElementById("videoModal");
  const patientVideo = document.getElementById("patientVideo");
  const closeVideo = document.getElementById("closeVideo");
  const openVideo = () => {
    if (!videoModal || !patientVideo) return;
    videoModal.classList.add("open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const playRequest = patientVideo.play();
    if (playRequest && typeof playRequest.catch === "function") playRequest.catch(() => {});
    if (closeVideo) closeVideo.focus();
  };
  const shutVideo = () => {
    if (!videoModal || !patientVideo) return;
    patientVideo.pause();
    patientVideo.currentTime = 0;
    videoModal.classList.remove("open");
    videoModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };
  document.querySelectorAll(".story-photo .play").forEach(playButton => {
    playButton.setAttribute("role", "button");
    playButton.setAttribute("tabindex", "0");
    playButton.setAttribute("aria-label", "Play patient story sample video");
    playButton.addEventListener("click", openVideo);
    playButton.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openVideo();
      }
    });
  });
  if (closeVideo) closeVideo.addEventListener("click", shutVideo);
  if (videoModal) videoModal.querySelectorAll("[data-close-video]").forEach(el => el.addEventListener("click", shutVideo));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && videoModal && videoModal.classList.contains("open")) shutVideo();
  });

  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 450);
  }, { passive: true });
  if (backToTop) backToTop.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));

  // Highlight the treatment navigation link while scrolling through sections.
  const sectionLinks = document.querySelectorAll(".section-nav a");
  const observedSections = [...sectionLinks].map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sectionLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, {rootMargin: "-25% 0px -65% 0px"});
    observedSections.forEach(section => observer.observe(section));
  }
});
