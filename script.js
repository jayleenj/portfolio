let linkedIn = document.querySelector('.section-container .section:nth-child(2) img');
let github = document.querySelector('.section-container .section:nth-child(1) img');

linkedIn.addEventListener('click', function() {
    window.open('https://www.linkedin.com/in/jayleen-juarez-42985338b', '_blank');
});

linkedIn.addEventListener('mouseover', function() {
    linkedIn.style.cursor = 'pointer';
});

github.addEventListener('click', function() {
    window.open('https://github.com/jayleenj', '_blank');
});

github.addEventListener('mouseover', function() {
    github.style.cursor = 'pointer';
});