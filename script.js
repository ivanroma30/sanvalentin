const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const initialContent = document.getElementById('initial-content');
const successContent = document.getElementById('success-content');
const rainContainer = document.getElementById('rain-container');
const musicBtn = document.getElementById('music-control');
const bgMusic = document.getElementById('bg-music');

let isMusicPlaying = false;

// Intentar reproducir música automáticamente al cargar (puede fallar por políticas del navegador)
window.addEventListener('load', () => {
    bgMusic.volume = 0.5; // Volumen al 50%
    // Intentamos reproducir
    const playPromise = bgMusic.play();

    if (playPromise !== undefined) {
        playPromise.then(_ => {
            isMusicPlaying = true;
            updateMusicIcon();
        })
            .catch(error => {
                // Auto-play was prevented
                console.log("Autoplay prevented. Waiting for interaction.");
            });
    }
});

// Reproducir al primer click en cualquier parte si no está sonando
document.body.addEventListener('click', () => {
    if (!isMusicPlaying) {
        bgMusic.play();
        isMusicPlaying = true;
        updateMusicIcon();
    }
}, { once: true });

musicBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Evitar que dispare el listener del body
    if (isMusicPlaying) {
        bgMusic.pause();
    } else {
        bgMusic.play();
    }
    isMusicPlaying = !isMusicPlaying;
    updateMusicIcon();
});

function updateMusicIcon() {
    if (isMusicPlaying) {
        musicBtn.textContent = '🎶';
        musicBtn.style.opacity = '1';
    } else {
        musicBtn.textContent = '🔇';
        musicBtn.style.opacity = '0.7';
    }
}

// Lógica del botón "No" esquivo
const moveNoBtn = () => {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const newX = Math.random() * (windowWidth - btnWidth - 40) + 20;
    const newY = Math.random() * (windowHeight - btnHeight - 40) + 20;

    noBtn.classList.add('moving');
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
};

noBtn.addEventListener('mouseover', moveNoBtn);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoBtn();
});
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoBtn();
});

yesBtn.addEventListener('click', () => {
    initialContent.classList.add('hidden');
    successContent.classList.remove('hidden');
    startRain();
});

function startRain() {
    const emojis = ['🐱', '💖', '🌸', '😻', '🐾', '😽', '💌', '💍'];
    const duration = 8000;
    const intervalTime = 100;

    const interval = setInterval(() => {
        createDrop(emojis);
    }, intervalTime);

    setTimeout(() => {
        clearInterval(interval);
    }, duration);
}

function createDrop(emojis) {
    const drop = document.createElement('div');
    drop.classList.add('drop');
    drop.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    drop.style.left = Math.random() * 100 + 'vw';

    const animationDuration = Math.random() * 2 + 3;
    drop.style.animationDuration = `${animationDuration}s`;

    const fontSize = Math.random() * 1.5 + 1.5;
    drop.style.fontSize = `${fontSize}rem`;

    rainContainer.appendChild(drop);

    setTimeout(() => {
        drop.remove();
    }, animationDuration * 1000);
}
