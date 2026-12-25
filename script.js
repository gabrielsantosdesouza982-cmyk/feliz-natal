const ornaments = document.querySelector('#ornaments');
const modal = document.querySelector('#photoModal');
const modalImage = document.querySelector('#modalImage');
const modalCaption = document.querySelector('#modalCaption');
const closeModal = document.querySelector('#closeModal');
const openRedLetter = document.querySelector('#openRedLetter');
const loveModal = document.querySelector('#loveModal');
const closeLove = document.querySelector('#closeLove');
const loveBurst = document.querySelector('#loveBurst');
const letterModal = document.querySelector('#letterModal');
const openLetter = document.querySelector('#openLetter');
const openGreenLetter = document.querySelector('#openGreenLetter');
const greenLetterPhoto = document.querySelector('#greenLetterPhoto');
const closeLetter = document.querySelector('#closeLetter');
const musicToggle = document.querySelector('#musicToggle');
const musicIcon = document.querySelector('#musicIcon');
const musicLabel = document.querySelector('#musicLabel');
const equalizeAudio = document.querySelector('#equalizeAudio');
let yellowOpened = false;
let greenOpened = false;

const photosByColor = {
  red: [
    'fotos/bonita-1.jpg.jpeg',
    'fotos/bonita-2.jpg.jpeg',
    'fotos/bonita-3.jpg.jpeg',
    'fotos/bonita-4.jpg.jpeg'
  ],
  green: [
    'fotos/casual-1.jpg.jpg',
    'fotos/casual-2.jpg.jpeg',
    'fotos/2312ae76-6e95-4520-a227-105402126b9b.jpg'
  ],
  yellow: [
    'fotos/engracada-1.jpg.jpeg',
    'fotos/engracada-2.jpg.jpeg'
  ]
};

const positions = [
  [50, 19], [35, 31], [66, 34], [50, 43],
  [25, 52], [76, 55], [39, 64], [61, 70],
  [18, 76], [82, 79], [34, 88], [66, 88]
];

const colors = [
  ['#d61f3c', '#7d1021'], ['#1e8a61', '#0c5035'],
  ['#d4a52b', '#80621b'], ['#bc2a45', '#711225'],
  ['#25765a', '#114332'], ['#e0b54f', '#8e681a']
];

function render() {
  ornaments.replaceChildren();

  Array.from({ length: 12 }, (_, i) => i).forEach(i => {
    const [x, y] = positions[i];
    const [color1, color2] = colors[i % colors.length];
    const colorName = ['red', 'green', 'yellow'][i % 3];
    const group = photosByColor[colorName];
    const photo = group[Math.floor(i / 3) % group.length];
    const button = document.createElement('button');
    button.className = 'ornament';
    button.style.left = `${x}%`;
    button.style.top = `${y}%`;
    button.style.setProperty('--color1', color1);
    button.style.setProperty('--color2', color2);
    button.setAttribute('aria-label', `Abrir foto ${i + 1}`);

    button.addEventListener('click', () => {
      modalImage.src = photo;
      modalImage.alt = 'Foto de lembrança';
      modalCaption.textContent = 'Um momento especial';
      modal.showModal();
    });

    ornaments.appendChild(button);
  });
}

closeModal.addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});

openRedLetter.addEventListener('click', () => {
  openRedLetter.classList.add('exploding');
  window.setTimeout(() => {
    createLoveBurst();
    loveModal.showModal();
  }, 700);
});

function createLoveBurst() {
  loveBurst.replaceChildren();
  const colors = ['#ffcf56', '#ff6b7d', '#ffffff', '#d5183e'];

  Array.from({ length: 36 }, (_, i) => {
    const particle = document.createElement('span');
    particle.className = 'love-particle';
    particle.style.setProperty('--angle', `${i * 10}deg`);
    particle.style.setProperty('--distance', `${130 + (i % 6) * 22}px`);
    particle.style.setProperty('--particle-color', colors[i % colors.length]);
    particle.style.animationDelay = `${(i % 4) * 35}ms`;
    loveBurst.appendChild(particle);
  });
}
closeLove.addEventListener('click', () => loveModal.close());
loveModal.addEventListener('click', event => {
  if (event.target === loveModal) loveModal.close();
});

openLetter.addEventListener('click', () => {
  yellowOpened = true;
  greenLetterPhoto.hidden = true;
  letterModal.showModal();
});
openGreenLetter.addEventListener('click', () => {
  if (yellowOpened) greenOpened = true;
  greenLetterPhoto.hidden = false;
  letterModal.showModal();

  if (yellowOpened && greenOpened) {
    openRedLetter.disabled = false;
  }
});
closeLetter.addEventListener('click', () => {
  letterModal.close();
  stopMusic();
});
letterModal.addEventListener('click', event => {
  if (event.target === letterModal) {
    letterModal.close();
    stopMusic();
  }
});

let musicPlaying = false;

function startMusic() {
  equalizeAudio.play().then(() => {
    musicPlaying = true;
    musicIcon.textContent = '❚❚';
    musicLabel.textContent = 'Pausar Equalize';
  }).catch((error) => {
    if (error.name === 'AbortError') return;

    musicPlaying = false;
    musicIcon.textContent = '▶';
    musicLabel.textContent = 'Não foi possível tocar';
    console.error('Erro ao reproduzir equalize.mp3:', error);
  });
}

function stopMusic() {
  equalizeAudio.pause();
  musicPlaying = false;
  musicIcon.textContent = '▶';
  musicLabel.textContent = 'Tocar Equalize - Pitty';
}

musicToggle.addEventListener('click', () => {
  if (musicPlaying) stopMusic();
  else startMusic();
});

equalizeAudio.addEventListener('error', () => {
  musicPlaying = false;
  musicIcon.textContent = '▶';
  musicLabel.textContent = 'Formato de áudio incompatível';
});

equalizeAudio.addEventListener('ended', stopMusic);
equalizeAudio.addEventListener('pause', () => {
  if (!equalizeAudio.ended && musicPlaying) {
    musicPlaying = false;
    musicIcon.textContent = '▶';
    musicLabel.textContent = 'Continuar Equalize - Pitty';
  }
});
equalizeAudio.addEventListener('play', () => {
  musicPlaying = true;
  musicIcon.textContent = '❚❚';
  musicLabel.textContent = 'Pausar Equalize';
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (modal.open) modal.close();
    if (letterModal.open) {
      letterModal.close();
      stopMusic();
    }
  }
});

render();
