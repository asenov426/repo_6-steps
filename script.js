const indicator = document.getElementById('indicator');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const circles = document.querySelectorAll('.circle');

let currentActive = 1;

next.addEventListener('click', () => {
    currentActive++;

    if(currentActive === 2) {
        prev.disabled = false;
    }else if (currentActive === circles.length){
        next.disabled = true;  
    }

    circles.forEach((circle, idx) => {
        if(idx === currentActive - 1) {
            circle.classList.add('active');
        }  
    });

    const actives = document.querySelectorAll('.active');

    indicator.style.width = (actives.length - 1) / (circles.length - 1) * 100 + '%';
});

prev.addEventListener('click', () => {
    currentActive--;

    if(currentActive === circles.length - 1) {
        next.disabled = false; 
    }else if (currentActive === 1){
        prev.disabled = true;
    }

    circles.forEach((circle, idx) => {
        if(idx === currentActive) {
            circle.classList.remove('active');
        }  
    });

    const actives = document.querySelectorAll('.active');

    indicator.style.width = (actives.length - 1) / (circles.length - 1) * 100 + '%';
});
