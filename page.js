    window.addEventListener("load", function () {
      
      // --- INIT ICONS ---
      lucide.createIcons();

      // --- GSAP HERO ANIMATION ---
      gsap.from(".hero-card", { y: 30, opacity: 0, duration: 1, ease: "power2.out", delay: 0.1 });

      // --- GSAP MARQUEE (FIXED LOGIC) ---
      const track = document.getElementById("marqueeTrack");
      const shell = document.getElementById("marqueeShell");

      if (track && shell) {
        // 1. Дублируем элементы
        const items = Array.from(track.children);
        items.forEach(item => track.appendChild(item.cloneNode(true)));

        // 2. Вычисляем длину ОДНОГО цикла
        // Мы клонировали элементы, так что полная ширина - это 2 набора.
        // Берем scrollWidth и делим на 2. Это самый надежный способ.
        const totalWidth = track.scrollWidth / 2;

        // 3. Запускаем анимацию с помощью wrap()
        // wrap(min, max) автоматически "заворачивает" число в диапазон
        const wrapWidth = gsap.utils.wrap(-totalWidth, 0);

        const marqueeTl = gsap.to(track, {
          x: -totalWidth, // Двигаем влево
          duration: 30,   // Время одного цикла (сек)
          ease: "none",
          repeat: -1,     // Бесконечно
          modifiers: {
            x: function(x) {
              // Эта магия GSAP заставляет значения зацикливаться идеально
              return wrapWidth(parseFloat(x)) + "px";
            }
          }
        });

        // Взаимодействие (пауза при наведении)
        shell.addEventListener("mouseenter", () => marqueeTl.pause());
        shell.addEventListener("mouseleave", () => marqueeTl.play());
        shell.addEventListener("touchstart", () => marqueeTl.pause(), { passive: true });
        shell.addEventListener("touchend", () => marqueeTl.play());
      }
    });