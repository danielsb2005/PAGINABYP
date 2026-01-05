
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

 
function navigate(targetId) {
   
    const sections = document.querySelectorAll('.page');
    sections.forEach(section => {
        section.classList.add('hidden');
    });

    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        
      
        const activeLink = document.querySelector(`.nav-menu a[href="#${targetId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

   
    const navMenu = document.getElementById('navMenu');
    if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
}


document.addEventListener('DOMContentLoaded', () => {
  
    const sections = document.querySelectorAll('.page');
    sections.forEach(section => {
        if (section.id !== 'inicio') {
            section.classList.add('hidden');
        }
    });

    
    const initialLink = document.querySelector('.nav-menu a[href="#inicio"]');
    if (initialLink) {
        initialLink.classList.add('active');
    }
});