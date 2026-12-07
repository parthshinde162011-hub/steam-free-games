const games = [
  { name: 'Slope', url: 'https://slope-game.github.io/', genres: ['Action'], art: 'linear-gradient(135deg, #10243d, #146875 56%, #12213b)', glow: '#25e4ef' },
  { name: '2048', url: 'https://play2048.co/', genres: ['Puzzle'], art: 'linear-gradient(135deg, #4a2d18, #bf762d 53%, #352419)', glow: '#ffbd52' },
  { name: 'Moto X3M', url: 'https://www.crazygames.com/embed/moto-x3m', genres: ['Racing', 'Action'], art: 'linear-gradient(135deg, #39222a, #a64742 54%, #30202d)', glow: '#ff725c' },
  { name: 'Tetris', url: 'https://tetris.com/play-tetris', genres: ['Puzzle'], art: 'linear-gradient(135deg, #192448, #4148a1 55%, #202244)', glow: '#8591ff' },
  { name: 'Snake', url: 'https://playsnake.io/', genres: ['Puzzle', 'IO Games'], art: 'linear-gradient(135deg, #133326, #267e50 54%, #152b2b)', glow: '#61f49a' },
  { name: 'Subway Surfers Clone', url: 'https://www.crazygames.com/embed/subway-surfers', genres: ['Action'], art: 'linear-gradient(135deg, #42244a, #a83e81 54%, #352047)', glow: '#ff7bca' },
  { name: 'Stickman Hook', url: 'https://www.crazygames.com/embed/stickman-hook', genres: ['Action'], art: 'linear-gradient(135deg, #25304a, #5366a4 55%, #202d3f)', glow: '#9ab9ff' },
  { name: 'Run 3', url: 'https://www.crazygames.com/embed/run-3', genres: ['Action'], art: 'linear-gradient(135deg, #252142, #6347a4 53%, #222b4d)', glow: '#bc93ff' },
  { name: 'Paper.io 2', url: 'https://paper-io.com/', genres: ['IO Games', 'Action'], art: 'linear-gradient(135deg, #152e34, #218a87 55%, #173145)', glow: '#65e6d8' },
  { name: 'Smash Karts', url: 'https://smashkarts.io/', genres: ['Racing', 'IO Games', 'Action'], art: 'linear-gradient(135deg, #382d17, #b27b29 54%, #34221c)', glow: '#ffc354' },
  { name: '1v1.LOL', url: 'https://1v1.lol/', genres: ['Action'], art: 'linear-gradient(135deg, #202d44, #3e68a5 55%, #1c293f)', glow: '#75baff' },
  { name: 'Wordle', url: 'https://www.nytimes.com/games/wordle/index.html', genres: ['Puzzle'], art: 'linear-gradient(135deg, #234033, #528c5a 55%, #1e352f)', glow: '#9cef87' }
];

const grid = document.querySelector('#games-grid');
const searchInput = document.querySelector('#game-search');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#game-dialog');
const frame = document.querySelector('#game-frame');
const frameLoading = document.querySelector('#frame-loading');
const iframeWrap = document.querySelector('#iframe-wrap');
const fullscreenButton = document.querySelector('#fullscreen-button');
const closeButton = document.querySelector('#close-game');
const openNewTab = document.querySelector('#open-new-tab');
let activeFilter = 'All';

function renderGames() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const visibleGames = games.filter((game) => {
    const matchingFilter = activeFilter === 'All' || game.genres.includes(activeFilter);
    const matchingSearch = `${game.name} ${game.genres.join(' ')}`.toLocaleLowerCase().includes(query);
    return matchingFilter && matchingSearch;
  });

  resultCount.textContent = visibleGames.length;
  emptyState.hidden = visibleGames.length > 0;
  grid.hidden = visibleGames.length === 0;
  grid.innerHTML = visibleGames.map((game, index) => {
    const gameIndex = games.indexOf(game) + 1;
    return `
      <article class="game-card" data-game-index="${gameIndex - 1}" tabindex="0" role="button" aria-label="Play ${game.name}" style="--art-bg:${game.art};--art-glow:${game.glow};animation-delay:${Math.min(index * 35, 280)}ms">
        <div class="game-art" aria-hidden="true"><span class="art-glow"></span><span class="art-title">${game.name}</span><span class="art-index">PLAY 0${gameIndex}</span></div>
        <div class="game-content">
          <h3 class="game-title">${game.name}</h3>
          <div class="game-genres">${game.genres.map((genre) => `<span class="genre-tag">${genre}</span>`).join('')}</div>
          <button class="play-button" type="button" data-play-game="${gameIndex - 1}">Play Now - No Download <span aria-hidden="true">↗</span></button>
        </div>
      </article>`;
  }).join('');
}

function playGame(game) {
  document.querySelector('#dialog-title').textContent = game.name;
  document.querySelector('#stage-game-name').textContent = game.name;
  openNewTab.href = game.url;
  frameLoading.classList.remove('loaded');
  frame.src = game.url;
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('dialog-open');
}

function closeGame() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  dialog.close();
}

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
  const playButton = event.target.closest('[data-play-game]');
  const card = event.target.closest('[data-game-index]');
  if (playButton) {
    playGame(games[Number(playButton.dataset.playGame)]);
  } else if (card) {
    playGame(games[Number(card.dataset.gameIndex)]);
  }
});
grid.addEventListener('keydown', (event) => {
  if (event.target.closest('button')) return;
  const card = event.target.closest('[data-game-index]');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    playGame(games[Number(card.dataset.gameIndex)]);
  }
});

frame.addEventListener('load', () => frameLoading.classList.add('loaded'));
fullscreenButton.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await iframeWrap.requestFullscreen();
    }
  } catch {
    // Fullscreen may be unavailable in some embedded/mobile browsers; the responsive player remains usable.
  }
});
closeButton.addEventListener('click', closeGame);
dialog.addEventListener('close', () => {
  frame.src = 'about:blank';
  document.body.classList.remove('dialog-open');
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) closeGame();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && dialog.open) closeGame();
});

renderGames();
