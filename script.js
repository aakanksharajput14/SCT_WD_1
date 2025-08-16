

(function () {
  const navbar = document.querySelector('.navbar');
  const toggleScrollClass = () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };

  
  window.addEventListener('scroll', toggleScrollClass);
  window.addEventListener('load', toggleScrollClass);
})();
