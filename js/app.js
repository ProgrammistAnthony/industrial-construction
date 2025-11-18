document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".header_burger");
  const mobileNav = document.querySelector(".header_nav-mobile");
  const headerContent = document.querySelector(".header_content");

  burger.addEventListener("click", (e) => {
    e.stopPropagation(); // чтобы клик по бургеру не срабатывал на документ
    burger.classList.toggle("active");
    mobileNav.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
  });

  // Закрытие меню при клике вне
  document.addEventListener("click", (e) => {
    if (mobileNav.classList.contains("active")) {
      if (!headerContent.contains(e.target)) {
        burger.classList.remove("active");
        mobileNav.classList.remove("active");
        document.body.classList.remove("no-scroll");
      }
    }
  });

  // Предотвращаем закрытие при клике по самому меню
  mobileNav.addEventListener("click", (e) => {
    e.stopPropagation();
  });
});

// Reclame

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".reclame_content");
  const btnNext = document.querySelector(".reclame_btn-right");
  const btnPrev = document.querySelector(".reclame_btn-left");

  if (!slider) return;

  let autoScroll;
  let isHovered = false;

  // Функция плавной прокрутки
  function scrollSlider(direction = "right") {
    const cardWidth = slider.querySelector(".reclame_cards").offsetWidth + 20; // +gap
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (direction === "right") {
      if (slider.scrollLeft + cardWidth >= maxScroll) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    } else {
      if (slider.scrollLeft - cardWidth <= 0) {
        slider.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: -cardWidth, behavior: "smooth" });
      }
    }
  }

  // Автоматическая прокрутка каждые 2 сек
  function startAutoScroll() {
    autoScroll = setInterval(() => {
      if (!isHovered) scrollSlider("right");
    }, 2000);
  }

  function stopAutoScroll() {
    clearInterval(autoScroll);
  }

  // Наведение мыши — пауза
  slider.addEventListener("mouseenter", () => {
    isHovered = true;
    stopAutoScroll();
  });

  slider.addEventListener("mouseleave", () => {
    isHovered = false;
    startAutoScroll();
  });

  // Кнопки
  btnNext.addEventListener("click", () => scrollSlider("right"));
  btnPrev.addEventListener("click", () => scrollSlider("left"));

  // Запуск
  startAutoScroll();
});


// feedback

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".feedback_articles");
  const slides = document.querySelectorAll(".feedback_article");
  const prevBtn = document.querySelector(".feedback_btn-left");
  const nextBtn = document.querySelector(".feedback_btn-right");

  let currentIndex = 0;
  let slideWidth = slides[0].offsetWidth + 20; // ширина карточки + gap
  let visibleSlides = getVisibleSlides();

  // функция обновления позиции
  function updateSliderPosition() {
    slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    slider.style.transition = "transform 0.6s ease";
  }

  // кнопка "вперёд"
  nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex > slides.length - visibleSlides) {
      currentIndex = 0; // возвращаемся в начало
    }
    updateSliderPosition();
  });

  // кнопка "назад"
  prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = slides.length - visibleSlides; // уходим в конец
    }
    updateSliderPosition();
  });

  // адаптив — определяем, сколько карточек видно
  function getVisibleSlides() {
    const width = window.innerWidth;
    if (width < 600) return 1;
    if (width < 992) return 2;
    if (width < 1400) return 3;
    return 4;
  }

  // обновляем при изменении размера окна
  window.addEventListener("resize", () => {
    slideWidth = slides[0].offsetWidth + 20;
    visibleSlides = getVisibleSlides();
    updateSliderPosition();
  });
});


// projects

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".projects_articles");
  const slides = document.querySelectorAll(".projects_article");
  const prevBtn = document.querySelector(".projects_btn-left");
  const nextBtn = document.querySelector(".projects_btn-right");

  let currentIndex = 0;
  let slideWidth = slides[0].offsetWidth + 20; // ширина карточки + gap
  let visibleSlides = getVisibleSlides();

  // обновляем позицию
  function updateSliderPosition() {
    slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    slider.style.transition = "transform 0.6s ease";
  }

  // кнопка "вперед"
  nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex > slides.length - visibleSlides) {
      currentIndex = 0; // возвращаемся в начало
    }
    updateSliderPosition();
  });

  // кнопка "назад"
  prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = slides.length - visibleSlides; // уходим в конец
    }
    updateSliderPosition();
  });

  // вычисление количества видимых карточек (адаптив)
  function getVisibleSlides() {
    const width = window.innerWidth;
    if (width < 600) return 1;
    if (width < 992) return 2;
    if (width < 1400) return 3;
    return 4;
  }

  // обновление при ресайзе
  window.addEventListener("resize", () => {
    slideWidth = slides[0].offsetWidth + 20;
    visibleSlides = getVisibleSlides();
    updateSliderPosition();
  });
});

// workers

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".workers_articles");
  const slides = Array.from(document.querySelectorAll(".workers_article"));
  const prevBtn = document.querySelector(".workers_btn-left");
  const nextBtn = document.querySelector(".workers_btn-right");

  if (!slider || slides.length === 0 || !prevBtn || !nextBtn) return; // безопасный выход

  let currentIndex = 0;
  const getGap = () => {
    // пытаемся прочитать gap контейнера, fallback 20
    const gapStr = getComputedStyle(slider).gap;
    const g = parseInt(gapStr, 10);
    return Number.isFinite(g) ? g : 20;
  };
  let gap = getGap();
  let slideWidth = slides[0].offsetWidth + gap;
  let visible = getVisibleSlides();

  // обновляет transform
  function updateSliderPosition() {
    const maxIndex = Math.max(0, slides.length - visible);
    // гарантируем диапазон currentIndex
    if (currentIndex > maxIndex) currentIndex = 0;
    if (currentIndex < 0) currentIndex = maxIndex;
    slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    slider.style.transition = "transform 0.6s ease";
  }

  // вычисление количества видимых карточек (адаптив)
  function getVisibleSlides() {
    const w = window.innerWidth;
    if (w < 600) return 1;
    if (w < 992) return 2;
    if (w < 1400) return 3;
    return 4;
  }

  // пересчитать размеры (вызывать при init и resize)
  function recalc() {
    gap = getGap();
    // если карточки могут иметь разные ширины — берем актуальную ширину первой (CSS у тебя фиксирует 340)
    slideWidth = slides[0].offsetWidth + gap;
    visible = getVisibleSlides();
    updateSliderPosition();
  }

  // кнопки
  nextBtn.addEventListener("click", () => {
    const maxIndex = Math.max(0, slides.length - visible);
    currentIndex++;
    if (currentIndex > maxIndex) currentIndex = 0;
    updateSliderPosition();
  });

  prevBtn.addEventListener("click", () => {
    const maxIndex = Math.max(0, slides.length - visible);
    currentIndex--;
    if (currentIndex < 0) currentIndex = maxIndex;
    updateSliderPosition();
  });

  // при клике на ссылку внутри карточки — тоже можно закрывать/действовать (опционально)
  // slider.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {/* noop */}));

  // пересчёт при ресайзе
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(recalc, 120);
  });

  // init
  recalc();
});


// Fancybox
Fancybox.bind("[data-fancybox='feedback']", {
  Toolbar: true,
  closeButton: "top",
  Thumbs: false,
});


// Модальное окно с заявкой

document.addEventListener("DOMContentLoaded", () => {
  const popUp = document.querySelector(".pop-up");
  const popUpContainer = document.querySelector(".pop-up_container");
  const openBtn = document.querySelector(".hero_content_btn-2");
  const openBtn2 = document.querySelector(".window_btn");
  
  openBtn2.addEventListener("click", () => {
    popUp.classList.add("active");
    document.body.style.overflow = "hidden"; // блокируем фон
});
  openBtn.addEventListener("click", () => {
      popUp.classList.add("active");
      document.body.style.overflow = "hidden"; // блокируем фон
  });

  // закрытие кликом вне контейнера
  popUp.addEventListener("click", (e) => {
      if (!popUpContainer.contains(e.target)) {
          popUp.classList.remove("active");
          document.body.style.overflow = "auto";
      }
  });

  // закрытие по ESC
  document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
          popUp.classList.remove("active");
          document.body.style.overflow = "auto";
      }
  });
});

// Модальное окно с звонком

document.addEventListener("DOMContentLoaded", () => {

  const callButtons = document.querySelectorAll(".header_btn, .header_btn-2, .footer_btn");
  const popUpCall = document.querySelector(".pop-up_call");
  const popUpContainer = popUpCall.querySelector(".pop-up_container");

 
  callButtons.forEach(btn => {
      btn.addEventListener("click", () => {
          popUpCall.classList.add("active");
          document.body.style.overflow = "hidden"; 
      });
  });

  // Закрытие модалки по клику вне контейнера
  popUpCall.addEventListener("click", (e) => {
      if (!popUpContainer.contains(e.target)) {
          popUpCall.classList.remove("active");
          document.body.style.overflow = "auto"; 
      }
  });

  // Закрытие по клавише ESC
  document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
          popUpCall.classList.remove("active");
          document.body.style.overflow = "auto";
      }
  });
});

//Маска
document.addEventListener("DOMContentLoaded", () => {
  const phoneInput = document.querySelector('input[name="number"]');

  phoneInput.addEventListener("input", function(e) {
      let x = this.value.replace(/\D/g, '').match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
      this.value = !x[2] ? x[1] : '+' + x[1] + ' (' + x[2] + (x[3] ? ') ' + x[3] : '') + (x[4] ? '-' + x[4] : '') + (x[5] ? '-' + x[5] : '');
  });
});