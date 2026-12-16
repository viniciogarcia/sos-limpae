const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
document.getElementById('year').textContent = new Date().getFullYear();

// CARROSSEL DE FOTOS NO CELULAR

// CARROSSEL AUTOMÁTICO DE FOTOS
const gallery = document.getElementById("heroGallery");

if (gallery) {
  const items = gallery.querySelectorAll(".hero-gallery-item");
  const dots = document.querySelectorAll(".gallery-dot");
  const prev = gallery.querySelector(".gallery-prev");
  const next = gallery.querySelector(".gallery-next");

  let current = 0;
  let autoplay;

  function showPhoto(index) {
    current = (index + items.length) % items.length;

    items.forEach((item, i) => {
      item.classList.toggle("active", i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });
  }

  function restartAutoplay() {
    clearInterval(autoplay);
    autoplay = setInterval(() => showPhoto(current + 1), 4000);
  }

  if (prev) {
  prev.addEventListener("click", () => {
    showPhoto(current - 1);
    restartAutoplay();
  });
}

if (next) {
  next.addEventListener("click", () => {
    showPhoto(current + 1);
    restartAutoplay();
  });
}

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showPhoto(i);
      restartAutoplay();
    });
  });

  showPhoto(0);
  restartAutoplay();
}

// CARROSSEL DE SERVIÇOS
const serviceGallery = document.getElementById("serviceGallery");

if (serviceGallery) {
  const cards = serviceGallery.querySelectorAll(".service-card");
  const dots = serviceGallery.querySelectorAll(".service-dot");
  const prev = serviceGallery.querySelector(".service-prev");
  const next = serviceGallery.querySelector(".service-next");

  let currentService = 0;
  let serviceAutoplay;

  function showService(index) {
    currentService = (index + cards.length) % cards.length;

    cards.forEach((card, i) => {
      card.classList.toggle("active", i === currentService);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentService);
    });
  }

  function restartServiceAutoplay() {
    clearInterval(serviceAutoplay);

    serviceAutoplay = setInterval(() => {
      showService(currentService + 1);
    }, 4000);
  }

  if (prev) {
    prev.addEventListener("click", () => {
      showService(currentService - 1);
      restartServiceAutoplay();
    });
  }

  if (next) {
    next.addEventListener("click", () => {
      showService(currentService + 1);
      restartServiceAutoplay();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showService(i);
      restartServiceAutoplay();
    });
  });

  showService(0);
  restartServiceAutoplay();
}

// CARROSSEL DE AVALIAÇÕES NO CELULAR

const reviewsGrid = document.querySelector(".reviews-grid");

if (reviewsGrid) {
  const reviewCards = reviewsGrid.querySelectorAll(".review-card");
  const reviewDots = document.querySelectorAll(".review-dot");

  function updateReviewDots() {
    const currentIndex = Math.round(
      reviewsGrid.scrollLeft / reviewCards[0].offsetWidth
    );

    reviewDots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  reviewDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      reviewsGrid.scrollTo({
        left: reviewCards[index].offsetLeft - reviewCards[0].offsetLeft,
        behavior: "smooth"
      });
    });
  });

  reviewsGrid.addEventListener("scroll", updateReviewDots);
  window.addEventListener("resize", updateReviewDots);

  // PASSAGEM AUTOMÁTICA DAS AVALIAÇÕES
  setInterval(() => {
    if (window.innerWidth > 800) return;

    const currentIndex = Math.round(
      reviewsGrid.scrollLeft / reviewCards[0].offsetWidth
    );

    const nextIndex = (currentIndex + 1) % reviewCards.length;

    reviewsGrid.scrollTo({
      left: reviewCards[nextIndex].offsetLeft - reviewCards[0].offsetLeft,
      behavior: "smooth"
    });
  }, 5000);
}

