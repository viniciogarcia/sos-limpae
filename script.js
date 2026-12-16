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
  let touchStartX = 0;
  let touchStartY = 0;

  function showService(index) {
    if (!cards.length) return;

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

  // ARRASTAR AS FOTOS NO CELULAR
  serviceGallery.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
    clearInterval(serviceAutoplay);
  }, { passive: true });

  serviceGallery.addEventListener("touchend", (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const touchEndY = event.changedTouches[0].clientY;

    const differenceX = touchStartX - touchEndX;
    const differenceY = touchStartY - touchEndY;

    if (
      Math.abs(differenceX) > 40 &&
      Math.abs(differenceX) > Math.abs(differenceY)
    ) {
      if (differenceX > 0) {
        showService(currentService + 1);
      } else {
        showService(currentService - 1);
      }
    }

    restartServiceAutoplay();
  }, { passive: true });

  showService(0);
  restartServiceAutoplay();
}
// CARROSSEL DE AVALIAÇÕES
const reviewsGrid = document.querySelector(".reviews-grid");

if (reviewsGrid) {
  const reviewCards = reviewsGrid.querySelectorAll(".review-card");
  const reviewDots = document.querySelectorAll(".reviews-dots .review-dot");

  let reviewAutoplay;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartIndex = 0;

  function getReviewIndex() {
    const gridRect = reviewsGrid.getBoundingClientRect();
    const center = gridRect.left + reviewsGrid.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    reviewCards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const distance = Math.abs(center - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  }

  function updateReviewDots() {
    const currentIndex = getReviewIndex();

    reviewDots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  function goToReview(index) {
    const target = (index + reviewCards.length) % reviewCards.length;

    reviewsGrid.scrollTo({
      left: reviewCards[target].offsetLeft - reviewCards[0].offsetLeft,
      behavior: "smooth"
    });

    reviewDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === target);
    });
  }

  function restartReviewAutoplay() {
    clearInterval(reviewAutoplay);

    reviewAutoplay = setInterval(() => {
      if (window.innerWidth <= 800) {
        goToReview(getReviewIndex() + 1);
      }
    }, 5000);
  }

  reviewDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goToReview(index);
      restartReviewAutoplay();
    });
  });

  reviewsGrid.addEventListener("scroll", updateReviewDots);

  reviewsGrid.style.touchAction = "pan-y";

  reviewsGrid.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
    touchStartIndex = getReviewIndex();
    clearInterval(reviewAutoplay);
  }, { passive: true });

  reviewsGrid.addEventListener("touchend", (event) => {
    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const differenceX = touchStartX - endX;
    const differenceY = touchStartY - endY;

    if (
      Math.abs(differenceX) > 40 &&
      Math.abs(differenceX) > Math.abs(differenceY)
    ) {
      goToReview(touchStartIndex + (differenceX > 0 ? 1 : -1));
    }

    restartReviewAutoplay();
  }, { passive: true });

  window.addEventListener("resize", updateReviewDots);

  updateReviewDots();
  restartReviewAutoplay();
}

