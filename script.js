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
