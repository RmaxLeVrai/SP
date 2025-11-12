let currentIndex = 0;
const card = document.getElementById('card');
const container = document.getElementById('card-container');

let startX = 0;

card.addEventListener('dragstart', (e) => {
    startX = e.clientX;
});

card.addEventListener('dragend', (e) => {
    const diffX = e.clientX - startX;

    if (diffX > 100) {
        handleChoice('smash');
    } else if (diffX < -100) {
        handleChoice('pass');
    } else {
        card.style.transform = 'translateX(0)';
    }
});

function handleChoice(choice) {
    const currentImg = images[currentIndex];
    fetch('/save', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            image: currentImg,
            choice: choice
        })
    });

    currentIndex++;
    if (currentIndex >= images.length) {
        card.style.display = 'none';
        container.innerHTML = '<h2>🎉 Fini ! Merci pour ta participation.</h2>';
        return;
    }

    card.src = `/static/img/${images[currentIndex]}`;
    card.style.transform = 'translateX(0)';
}
