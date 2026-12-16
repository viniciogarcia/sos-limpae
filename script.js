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
  let touchStartX = 0;
  let touchStartY = 0;

  function showPhoto(index) {
    current = (index + items.length) % items.length;

    items.forEach((item, i) => {
      item.classList.toggle("active", i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });
  }

  function pauseAutoplay() {
    clearInterval(autoplay);
  }

  function restartAutoplay() {
    pauseAutoplay();
    autoplay = setInterval(() => {
      showPhoto(current + 1);
    }, 4000);
  }

  // Setas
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

  // Bolinhas
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showPhoto(i);
      restartAutoplay();
    });
  });

  // Pausar quando o mouse estiver sobre a foto
  gallery.addEventListener("mouseenter", pauseAutoplay);
  gallery.addEventListener("mouseleave", restartAutoplay);

  // Pausar enquanto o dedo estiver sobre a foto
  gallery.addEventListener("touchstart", (event) => {
    pauseAutoplay();

    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });

  gallery.addEventListener("touchend", (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const touchEndY = event.changedTouches[0].clientY;

    const differenceX = touchStartX - touchEndX;
    const differenceY = touchStartY - touchEndY;

    // Só troca se o movimento for predominantemente horizontal
    if (Math.abs(differenceX) > 40 &&
        Math.abs(differenceX) > Math.abs(differenceY)) {

      if (differenceX > 0) {
        showPhoto(current + 1);
      } else {
        showPhoto(current - 1);
      }
    }

    restartAutoplay();
  }, { passive: true });

  gallery.addEventListener("touchcancel", restartAutoplay);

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

  let reviewTouchStartX = 0;
  let reviewStartIndex = 0;

  function getReviewIndex() {
    if (!reviewCards.length) return 0;

    return reviewCards.reduce((closestIndex, card, index) => {
      const currentDistance = Math.abs(
        card.offsetLeft - reviewsGrid.scrollLeft
      );

      const closestDistance = Math.abs(
        reviewCards[closestIndex].offsetLeft - reviewsGrid.scrollLeft
      );

      return currentDistance < closestDistance ? index : closestIndex;
    }, 0);
  }

  function updateReviewDots() {
    const currentIndex = getReviewIndex();

    reviewDots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  function goToReview(index) {
    if (!reviewCards.length) return;

    const target = (index + reviewCards.length) % reviewCards.length;

    reviewsGrid.scrollTo({
      left: reviewCards[target].offsetLeft - reviewCards[0].offsetLeft,
      behavior: "smooth"
    });
  }

  // Bolinhas
  reviewDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goToReview(index);
    });
  });

  reviewsGrid.addEventListener("scroll", updateReviewDots);
  window.addEventListener("resize", updateReviewDots);

  // Arrastar no celular
  reviewsGrid.addEventListener("touchstart", (event) => {
    reviewTouchStartX = event.changedTouches[0].clientX;
    reviewStartIndex = getReviewIndex();
  }, { passive: true });

  reviewsGrid.addEventListener("touchend", (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const movement = reviewTouchStartX - touchEndX;

    // Se tentar passar da última avaliação, volta à primeira
    if (
      movement > 40 &&
      reviewStartIndex === reviewCards.length - 1
    ) {
      goToReview(0);
    }
  }, { passive: true });

  // Passagem automática das avaliações
  setInterval(() => {
    if (window.innerWidth > 800 || !reviewCards.length) return;

    const currentIndex = getReviewIndex();
    goToReview(currentIndex + 1);
  }, 5000);

  updateReviewDots();
}

