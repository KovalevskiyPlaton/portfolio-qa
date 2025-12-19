// Бургер-меню функционал
    const burgerMenu = document.getElementById('burgerMenu');
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('overlay');
        
// Открытие/закрытие меню
burgerMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burgerMenu.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});
        
// Закрытие меню при клике на оверлей
overlay.addEventListener('click', closeMenu);
        
// Закрытие меню при клике на ссылку (уже есть в HTML)
function closeMenu() {
    navLinks.classList.remove('active');
    burgerMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}
        
// Закрытие меню при ресайзе окна (на больших экранах)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 767) {
            closeMenu();
    }
});

//NB
// Аккордеон для навыков
        const skillsToggle = document.getElementById('skillsToggle');
        const hiddenSkills = document.getElementById('hiddenSkills');
        
        skillsToggle.addEventListener('click', () => {
            hiddenSkills.classList.toggle('active');
            skillsToggle.classList.toggle('active');
            
            if (hiddenSkills.classList.contains('active')) {
                skillsToggle.innerHTML = '<i class="fas fa-chevron-down"></i>';
            } else {
                skillsToggle.innerHTML = '<i class="fas fa-chevron-down"></i>';
            }
        });
        
// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#') return ;
                
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
                
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
               });
            }
        });
    });

//NB    
// Закрытие аккордеона при клике вне его области
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.skills-container') && 
                !e.target.closest('.skills-toggle') && 
                hiddenSkills.classList.contains('active')) {
                hiddenSkills.classList.remove('active');
                skillsToggle.classList.remove('active');
            }
        });


    