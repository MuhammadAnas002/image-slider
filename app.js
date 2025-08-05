const slides = document.getElementById("slides");
  const totalSlides = 6;
  let current = 0;
  let autoSlide;
  const buttonsContainer = document.getElementById("buttons");

  // Create buttons
  for (let i = 0; i < totalSlides; i++) {
    const btn = document.createElement("button");
    btn.addEventListener("click", () => jumpToSlide(i));
    buttonsContainer.appendChild(btn);
  }

  const buttons = document.querySelectorAll(".buttons button");

  function updateButtons() {
    buttons.forEach((btn, index) => {
      btn.classList.toggle("active", index === current);
    });
  }

  function goToSlide(index, fast = false) {
    slides.style.transition = fast ? "transform 0.2s ease-in-out" : "transform 0.6s ease-in-out";
    slides.style.transform = `translateX(-${index * 100}%)`;
    current = index;
    updateButtons();
  }

  function autoPlay() {
    autoSlide = setInterval(() => {
      let next = (current + 1) % totalSlides;
      goToSlide(next);
    }, 3000);
  }

  function jumpToSlide(target) {
    clearInterval(autoSlide);
    if (target === current) {
      autoPlay();
      return;
    }

    const step = target > current ? 1 : -1;

    let intermediate = current;

    const animatePath = () => {
      intermediate += step;
      goToSlide(intermediate, true);
      if (intermediate !== target) {
        setTimeout(animatePath, 100);
      } else {
        autoPlay();
      }
    };

    animatePath();
  }

  updateButtons();
  goToSlide(0);
  autoPlay();