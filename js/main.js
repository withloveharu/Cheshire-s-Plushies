const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('nav ul');

hamburger.addEventListener('click', function() {
  navMenu.classList.toggle('aberto');
});

/* Fecha o menu ao clicar em um link */
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    navMenu.classList.remove('aberto');
  });
});

AOS.init({
  duration: 800,
  once: true
});

new Swiper('.depoimentos-swiper', {
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev'
  }
});