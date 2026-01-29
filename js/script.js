document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for Scroll Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optional: Stop observing once revealed
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Select elements to animate
  const revealElements = document.querySelectorAll('.section, .card, footer');
  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Interactive Avatar Effect
  const avatar = document.querySelector('.avatar-wrapper');
  if (avatar) {
    avatar.addEventListener('mousemove', (e) => {
      const rect = avatar.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xPercent = x / rect.width - 0.5;
      const yPercent = y / rect.height - 0.5;

      avatar.style.transform = `perspective(500px) rotateY(${xPercent * 20}deg) rotateX(${yPercent * -20}deg) scale(1.05)`;
    });

    avatar.addEventListener('mouseleave', () => {
      avatar.style.transform = 'perspective(500px) rotateY(0) rotateX(0) scale(1)';
    });
  }

  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Button Ripple Effect
  const buttons = document.querySelectorAll('.btn-main');
  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Don't block link navigation, just show effect
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      
      const ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.transform = 'translate(-50%, -50%)';
      ripple.style.width = '0';
      ripple.style.height = '0';
      ripple.style.background = 'rgba(255,255,255,0.4)';
      ripple.style.borderRadius = '50%';
      ripple.style.animation = 'ripple 0.6s linear';
      ripple.style.pointerEvents = 'none';
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
});

// Add Ripple Animation Style dynamically
const style = document.createElement('style');
style.innerHTML = `
  @keyframes ripple {
    to {
      width: 300px;
      height: 300px;
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
