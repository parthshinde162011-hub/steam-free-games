const steamGames = [
  { id: 730, name: 'Counter-Strike 2', genres: ['Shooter', 'Action'] },
  { id: 570, name: 'Dota 2', genres: ['MOBA', 'Action'] },
  { id: 440, name: 'Team Fortress 2', genres: ['Shooter', 'Action'] },
  { id: 1172470, name: 'Apex Legends', genres: ['Shooter', 'Action'] },
  { id: 578080, name: 'PUBG: BATTLEGROUNDS', genres: ['Shooter', 'Action'] },
  { id: 230410, name: 'Warframe', genres: ['Action', 'RPG'] },
  { id: 1085660, name: 'Destiny 2', genres: ['Shooter', 'Action', 'RPG'] },
  { id: 2694490, name: 'Path of Exile 2', genres: ['RPG', 'Action'] },
  { id: 236390, name: 'War Thunder', genres: ['Action'] },
  { id: 1407200, name: 'World of Tanks', genres: ['Action'] },
  { id: 1599340, name: 'Lost Ark', genres: ['RPG', 'Action'] },
  { id: 2767030, name: 'Marvel Rivals', genres: ['Shooter', 'Action'] }
];

const directGames = [
  { name: 'Slope', url: 'https://slope-game.github.io/', genres: ['Action'], art: 'linear-gradient(135deg, #10243d, #146875 56%, #12213b)', glow: '#25e4ef' },
  { name: '2048', url: 'https://play2048.co/', genres: ['Puzzle'], art: 'linear-gradient(135deg, #4a2d18, #bf762d 53%, #352419)', glow: '#ffbd52' },
  { name: 'Moto X3M', url: 'https://www.crazygames.com/embed/moto-x3m', genres: ['Racing', 'Action'], art: 'linear-gradient(135deg, #39222a, #a64742 54%, #30202d)', glow: '#ff725c' },
  { name: 'Tetris', url: 'https://tetris.com/play-tetris', genres: ['Puzzle'], art: 'linear-gradient(135deg, #192448, #4148a1 55%, #202244)', glow: '#8591ff' },
  { name: 'Snake', url: 'https://playsnake.io/', genres: ['Puzzle', 'IO'], art: 'linear-gradient(135deg, #133326, #267e50 54%, #152b2b)', glow: '#61f49a' },
  { name: 'Subway Surfers', url: 'https://www.crazygames.com/embed/subway-surfers', genres: ['Action'], art: 'linear-gradient(135deg, #42244a, #a83e81 54%, #352047)', glow: '#ff7bca' },
  { name: 'Stickman Hook', url: 'https://www.crazygames.com/embed/stickman-hook', genres: ['Action'], art: 'linear-gradient(135deg, #25304a, #5366a4 55%, #202d3f)', glow: '#9ab9ff' },
  { name: 'Run 3', url: 'https://www.crazygames.com/embed/run-3', genres: ['Action'], art: 'linear-gradient(135deg, #252142, #6347a4 53%, #222b4d)', glow: '#bc93ff' },
  { name: 'Paper.io 2', url: 'https://paper-io.com/', genres: ['IO', 'Action'], art: 'linear-gradient(135deg, #152e34, #218a87 55%, #173145)', glow: '#65e6d8' },
  { name: 'Smash Karts', url: 'https://smashkarts.io/', genres: ['Racing', 'IO', 'Action'], art: 'linear-gradient(135deg, #382d17, #b27b29 54%, #34221c)', glow: '#ffc354' },
  { name: '1v1.LOL', url: 'https://1v1.lol/', genres: ['Action'], art: 'linear-gradient(135deg, #202d44, #3e68a5 55%, #1c293f)', glow: '#75baff' },
  { name: 'Wordle', url: 'https://www.nytimes.com/games/wordle/index.html', genres: ['Puzzle'], art: 'linear-gradient(135deg, #234033, #528c5a 55%, #1e352f)', glow: '#9cef87' }
];

const grid = document.querySelector('#games-grid');
const searchInput = document.querySelector('#game-search');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const modeSwitch = document.querySelector('.mode-switch');
const modeTabs = [...document.querySelectorAll('.mode-tab')];
const sectionEyebrow = document.querySelector('#section-eyebrow');
const sectionCopy = document.querySelector('#section-copy');
const modeNote = document.querySelector('#mode-note');
const dialog = document.querySelector('#game-dialog');
const frame = document.querySelector('#game-frame');
const frameLoading = document.querySelector('#frame-loading');
const iframeWrap = document.querySelector('#iframe-wrap');
const fullscreenButton = document.querySelector('#fullscreen-button');
const closeButton = document.querySelector('#close-game');
const openNewTab = document.querySelector('#open-new-tab');
let activeMode = 'steam';
let activeFilter = 'All';
let loadingTimer;

function currentGames() {
  return activeMode === 'steam' ? steamGames : directGames;
}

function renderGames() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const visibleGames = currentGames().filter((game) => {
    const matchesGenre = activeFilter === 'All' || game.genres.includes(activeFilter);
    const matchesSearch = `${game.name} ${game.genres.join(' ')}`.toLocaleLowerCase().includes(query);
    return matchesGenre && matchesSearch;
  });

  resultCount.textContent = visibleGames.length;
  emptyState.hidden = visibleGames.length > 0;
  grid.hidden = visibleGames.length === 0;
  grid.setAttribute('aria-labelledby', activeMode === 'steam' ? 'steam-tab' : 'direct-tab');
  grid.innerHTML = visibleGames.map((game, visibleIndex) => {
    const gameIndex = currentGames().indexOf(game);
    if (activeMode === 'steam') {
      return `
        <article class="game-card steam-card" style="animation-delay:${Math.min(visibleIndex * 35, 280)}ms">
          <div class="game-image-wrap">
            <img class="game-image" src="https://cdn.akamai.steamstatic.com/steam/apps/${game.id}/header.jpg" alt="${game.name} artwork" loading="lazy" onerror="this.style.display='none'">
            <span class="free-badge">FREE TO PLAY</span>
          </div>
          <div class="card-content">
            <h3 class="card-title">${game.name}</h3>
            <div class="card-genres">${game.genres.map((genre) => `<span class="genre-tag">${genre}</span>`).join('')}</div>
            <a class="play-button" href="https://store.steampowered.com/app/${game.id}/" target="_blank" rel="noopener noreferrer">Download Free on Steam <span aria-hidden="true">↗</span></a>
          </div>
        </article>`;
    }

    return `
      <article class="game-card direct-card" data-game-index="${gameIndex}" tabindex="0" role="button" aria-label="Play ${game.name}" style="--art-bg:${game.art};--art-glow:${game.glow};animation-delay:${Math.min(visibleIndex * 35, 280)}ms">
        <div class="direct-art" aria-hidden="true"><span class="art-glow"></span><span class="art-title">${game.name}</span><span class="art-index">PLAY 0${gameIndex + 1}</span></div>
        <div class="card-content">
          <h3 class="card-title">${game.name}</h3>
          <div class="card-genres">${game.genres.map((genre) => `<span class="genre-tag">${genre}</span>`).join('')}</div>
          <button class="play-button" type="button" data-play-game="${gameIndex}">Play Now - No Download <span aria-hidden="true">↗</span></button>
        </div>
      </article>`;
  }).join('');
}

function updateModeContent() {
  const isSteam = activeMode === 'steam';
  sectionEyebrow.textContent = isSteam ? 'FREE TO PLAY ON STEAM' : 'PICK UP AND PLAY';
  sectionCopy.textContent = isSteam
    ? 'Official Steam store links. Steam app and game download required.'
    : 'Plays instantly in browser, no install!';
  modeNote.innerHTML = isSteam
    ? '<span aria-hidden="true">ⓘ</span> Requires Steam App + Download'
    : '<span aria-hidden="true">ⓘ</span> Plays instantly in browser, no install!';
  document.querySelector('#hero-eyebrow').textContent = isSteam ? 'FREE-TO-PLAY STEAM FAVORITES' : 'YOUR GAME. RIGHT NOW.';
  document.querySelector('#hero-title').childNodes[0].textContent = isSteam ? 'FREE STEAM GAMES' : 'PLAY INSTANTLY';
  document.querySelector('#hero-subtitle').textContent = isSteam ? 'Download and play for free!' : 'No Download, No Install!';
  document.querySelector('#hero-copy').innerHTML = isSteam
    ? 'Explore free-to-play Steam favorites and find your next adventure.<br class="desktop-break"> Your next match is waiting.'
    : 'Jump into a quick round or lose yourself for hours.<br class="desktop-break"> Pick a game and play right in your browser.';
  document.querySelector('#hero-note').textContent = isSteam ? 'Requires the Steam app and game download' : 'No downloads · No installs · Just play';
}

function setMode(mode, save = true) {
  activeMode = mode === 'direct' ? 'direct' : 'steam';
  modeTabs.forEach((tab) => {
    const selected = tab.dataset.mode === activeMode;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  modeSwitch.style.setProperty('--underline-left', activeMode === 'steam' ? '0%' : '50%');
  modeSwitch.style.setProperty('--underline-top', activeMode === 'steam' ? '0' : '50%');
  modeSwitch.style.setProperty('--underline-height', '50%');
  activeFilter = 'All';
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === 'All';
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  updateModeContent();
  renderGames();
  if (save) {
    try { localStorage.setItem('free-games-mode', activeMode); } catch { /* Storage can be disabled. */ }
  }
}

function playGame(game) {
  document.querySelector('#dialog-title').textContent = game.name;
  document.querySelector('#stage-game-name').textContent = game.name;
  openNewTab.href = game.url;
  frame.title = `${game.name} browser game`;
  frameLoading.classList.remove('loaded');
  window.clearTimeout(loadingTimer);
  frame.src = game.url;
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('dialog-open');
  // Some websites block embedding. Keep a working open-in-new-tab route and avoid an endless spinner.
  loadingTimer = window.setTimeout(() => frameLoading.classList.add('loaded'), 12000);
}

function closeGame() {
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  dialog.close();
}

modeTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => setMode(tab.dataset.mode));
  tab.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = modeTabs[index === 0 ? 1 : 0];
      next.focus();
      setMode(next.dataset.mode);
    }
  });
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderGames();
  });
});

searchInput.addEventListener('input', renderGames);
document.querySelector('#reset-filters').addEventListener('click', () => {
  activeFilter = 'All';
  searchInput.value = '';
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === 'All';
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderGames();
  searchInput.focus();
});

grid.addEventListener('click', (event) => {
  if (activeMode !== 'direct') return;
  const playButton = event.target.closest('[data-play-game]');
  const card = event.target.closest('[data-game-index]');
  const index = playButton ? Number(playButton.dataset.playGame) : card ? Number(card.dataset.gameIndex) : -1;
  if (index >= 0 && directGames[index]) playGame(directGames[index]);
});
grid.addEventListener('keydown', (event) => {
  if (activeMode !== 'direct' || event.target.closest('button')) return;
  const card = event.target.closest('[data-game-index]');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    playGame(directGames[Number(card.dataset.gameIndex)]);
  }
});

frame.addEventListener('load', () => {
  window.clearTimeout(loadingTimer);
  frameLoading.classList.add('loaded');
});
fullscreenButton.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await iframeWrap.requestFullscreen();
  } catch {
    // Fullscreen may be unavailable in some embedded/mobile browsers; the responsive player remains usable.
  }
});
closeButton.addEventListener('click', closeGame);
dialog.addEventListener('close', () => {
  window.clearTimeout(loadingTimer);
  frame.src = 'about:blank';
  document.body.classList.remove('dialog-open');
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) closeGame();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && dialog.open) closeGame();
});

let savedMode = 'steam';
try {
  const storedMode = localStorage.getItem('free-games-mode');
  if (storedMode === 'steam' || storedMode === 'direct') savedMode = storedMode;
} catch { /* Storage can be disabled; default to Steam games. */ }
setMode(savedMode, false);
