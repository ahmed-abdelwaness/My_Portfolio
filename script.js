document.addEventListener("DOMContentLoaded", () => {

  // ---------------- Typing Effect ----------------
  const typingElement = document.getElementById("typing");
  if (typingElement) {
    const typingRoles = ["Telecommunications Engineer", "Web Developer", "Cybersecurity Enthusiast"];
    let roleIndex = 0, charIndex = 0, isDeleting = false;

    function typeEffect() {
      let currentRole = typingRoles[roleIndex];
      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex--);
        if (charIndex < 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % typingRoles.length;
          setTimeout(typeEffect, 400);
        } else {
          setTimeout(typeEffect, 50);
        }
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex++);
        if (charIndex > currentRole.length) {
          isDeleting = true;
          setTimeout(typeEffect, 1200);
        } else {
          setTimeout(typeEffect, 100);
        }
      }
    }
    typeEffect();
  }

  // ---------------- Changing Text Effect ----------------
  const changingTextElement = document.getElementById("changing-text");
  if (changingTextElement) {
    const changingRoles = ["Frontend Developer 💻", "Cybersecurity Enthusiast 🔐", "Web Designer 🎨", "Tech Explorer 🚀"];
    let i = 0;

    function changeText() {
      changingTextElement.style.opacity = 0;
      setTimeout(() => {
        changingTextElement.textContent = changingRoles[i];
        changingTextElement.style.opacity = 1;
        i = (i + 1) % changingRoles.length;
      }, 500);
    }

    changeText();
    setInterval(changeText, 2500);
  }

  // ---------------- Scroll Animations + show projects immediately ----------------
  const scrollElements = document.querySelectorAll(".animate-on-scroll, .about-card, .contact-card, .project-card, .skill-card");

  function elementInView(el, dividend = 1.25) {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend;
  }

  function displayScrollElement(el) {
    el.classList.add("visible");
  }

  // Show all project cards immediately
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => card.classList.add('visible'));

  function handleScrollAnimation() {
    scrollElements.forEach(el => {
      if (elementInView(el)) displayScrollElement(el);
    });
  }

  window.addEventListener("scroll", handleScrollAnimation);
  handleScrollAnimation(); // show elements on page load

  // ---------------- Animate skill cards ----------------
  const skillCards = document.querySelectorAll('.skill-card');
  skillCards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = 1;
      card.style.transform = 'translateY(0)';
    }, index * 150);
  });

  // ---------------- Formspree AJAX with strict validation ----------------
  const form = document.getElementById('contactForm');
  const responseBox = document.getElementById('responseBox');

  if (form && responseBox) {
    form.addEventListener('submit', function(e) {
      e.preventDefault(); // prevent page reload

      // Get values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Name validation: letters and spaces only
      const namePattern = /^[a-zA-Z\s]+$/;
      if (!name || !namePattern.test(name)) {
        responseBox.style.display = 'block';
        responseBox.style.backgroundColor = '#dc3545';
        responseBox.style.color = '#fff';
        responseBox.textContent = 'Please enter a valid name (letters only).';
        return;
      }

      // Email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailPattern.test(email)) {
        responseBox.style.display = 'block';
        responseBox.style.backgroundColor = '#dc3545';
        responseBox.style.color = '#fff';
        responseBox.textContent = 'Please enter a valid email address.';
        return;
      }

      // Message validation
      if (!message) {
        responseBox.style.display = 'block';
        responseBox.style.backgroundColor = '#dc3545';
        responseBox.style.color = '#fff';
        responseBox.textContent = 'Please enter a message.';
        return;
      }

      const formData = new FormData(form);

      fetch("https://formspree.io/f/mwprzvdq", {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      })
      .then(response => {
        if(response.ok) {
          form.style.display = 'none';
          responseBox.style.display = 'block';
          responseBox.style.backgroundColor = '#0d6efd';
          responseBox.style.color = '#fff';
          responseBox.textContent = 'Thank you! Your message has been sent.';
        } else {
          responseBox.style.display = 'block';
          responseBox.style.backgroundColor = '#dc3545';
          responseBox.style.color = '#fff';
          responseBox.textContent = 'Oops! There was a problem sending your message.';
        }
      })
      .catch(() => {
        responseBox.style.display = 'block';
        responseBox.style.backgroundColor = '#dc3545';
        responseBox.style.color = '#fff';
        responseBox.textContent = 'Oops! Network error.';
      });
    });
  }

});
