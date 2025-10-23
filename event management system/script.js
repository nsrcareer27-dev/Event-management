
  // 🌟 Auto Slide + Manual Change
  const mainImg = document.getElementById("main-image");
  const thumbs = document.querySelectorAll(".gallery-thumbs img");
  let currentIndex = 0;
  let autoSlideInterval;

  const imageSources = Array.from(thumbs).map(img => img.src);

  function changeImage(imgElement) {
    mainImg.style.opacity = 0;
    setTimeout(() => {
      mainImg.src = imgElement.src;
      mainImg.style.opacity = 1;
    }, 400);

    thumbs.forEach(img => img.classList.remove("active"));
    imgElement.classList.add("active");
    currentIndex = imageSources.indexOf(imgElement.src);

    resetAutoSlide();
  }

  function autoSlide() {
    currentIndex = (currentIndex + 1) % imageSources.length;
    const nextImage = thumbs[currentIndex];
    changeImage(nextImage);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(autoSlide, 4000);
  }

  // Start auto-slide
  thumbs[0].classList.add("active");
  autoSlideInterval = setInterval(autoSlide, 4000);

    // 💬 FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      item.classList.toggle('active');
      faqItems.forEach(other => {
        if (other !== item) other.classList.remove('active');
      });
    });
  });
   // Smooth scroll for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Typing animation
        const keywords = [
            "Wedding Planner",
            "Corporate Events",
            "Birthday Parties",
            "DJ & Lighting",
            "Catering",
            "Photography",
            "Venue Booking"
        ];

        let keywordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const heroInput = document.querySelector('.hero .search-input input');

        function typeEffect() {
            const current = keywords[keywordIndex];
            
            if (isDeleting) {
                heroInput.placeholder = current.substring(0, charIndex - 1);
                charIndex--;
                if (charIndex === 0) {
                    isDeleting = false;
                    keywordIndex = (keywordIndex + 1) % keywords.length;
                    setTimeout(typeEffect, 500);
                } else {
                    setTimeout(typeEffect, 50);
                }
            } else {
                heroInput.placeholder = current.substring(0, charIndex + 1) + '...';
                charIndex++;
                if (charIndex === current.length) {
                    isDeleting = true;
                    setTimeout(typeEffect, 2000);
                } else {
                    setTimeout(typeEffect, 100);
                }
            }
        }

        setTimeout(typeEffect, 1000);