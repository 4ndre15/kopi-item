const navbarNav = document.querySelector('.navbar-nav');

//saat hamburger menu di klikkk
document.querySelector('#hamburger-menu').onclick = () =>{
    navbarNav.classList.toggle('active');
};

//klik diluar menghilangkan menu
const hamburger = document.querySelector('#hamburger-menu');

document.addEventListener('click', function(e) {
    if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)) 
        navbarNav.classList.remove('active');
    });