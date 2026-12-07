const games = [
  { id: 730, name: 'Counter-Strike 2', genres: ['Shooter', 'Action'], description: 'For over two decades, Counter-Strike has offered an elite competitive experience shaped by millions of players around the world. Now the next chapter is here: Counter-Strike 2.' },
  { id: 570, name: 'Dota 2', genres: ['MOBA', 'RPG'], description: 'Every day, millions of players worldwide enter battle as one of over a hundred Dota heroes. With regular updates, evolving gameplay, and endless ways to play, there is always a new challenge.' },
  { id: 440, name: 'Team Fortress 2', genres: ['Shooter', 'Action'], description: 'The most highly-rated free game of all time! Nine distinct classes provide a broad range of tactical abilities and personalities, and endless fun.' },
  { id: 1172470, name: 'Apex Legends', genres: ['Battle Royale', 'Shooter'], description: 'Master an ever-growing roster of legendary characters with powerful abilities, and experience strategic squad play and innovative gameplay in the next evolution of hero shooter and battle royale.' },
  { id: 578080, name: 'PUBG: BATTLEGROUNDS', genres: ['Battle Royale', 'Shooter'], description: 'Land on strategic locations, loot weapons and supplies, and survive to become the last team standing across a variety of diverse, exciting battlegrounds.' },
  { id: 230410, name: 'Warframe', genres: ['Action', 'RPG'], description: 'Awaken as an unstoppable warrior and battle alongside your friends in this story-driven free-to-play online action game.' },
  { id: 1085660, name: 'Destiny 2', genres: ['Action', 'Shooter'], description: 'Dive into the world of Destiny 2 to explore the mysteries of the solar system and experience responsive first-person shooter combat.' },
  { id: 2694490, name: 'Path of Exile 2', genres: ['RPG', 'Action'], description: 'Path of Exile 2 is a next-generation action RPG set in the dark world of Wraeclast. Embark on a journey to eradicate the spreading corruption.' },
  { id: 236390, name: 'War Thunder', genres: ['Action', 'Shooter'], description: 'Experience the most comprehensive free-to-play, cross-platform, MMO military game for Windows, Linux, Mac, PlayStation and Xbox.' },
  { id: 1407200, name: 'World of Tanks', genres: ['Action', 'Shooter'], description: 'Jump into a team-based online action game dedicated to armored warfare. Command more than 600 vehicles and join millions of players worldwide.' },
  { id: 1599340, name: 'Lost Ark', genres: ['RPG', 'Action'], description: 'Embark on an odyssey for the Lost Ark in a vast, vibrant world: explore new lands, seek out lost treasures, and test yourself in thrilling action combat.' },
  { id: 2767030, name: 'Marvel Rivals', genres: ['Shooter', 'Action'], description: 'Assemble an all-star squad of heroes and villains from across the Marvel multiverse, devise countless strategies by combining powers, and battle on ever-changing, destructible battlefields.' }
];

const grid = document.querySelector('#games-grid');
const searchInput = document.querySelector('#game-search');
const filters = [...document.querySelectorAll('.filter-button')];
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const resetButton = document.querySelector('#reset-filters');
const dialog = document.querySelector('#game-dialog');
const dialogClose = document.querySelector('.dialog-close');
let activeFilter = 'All';

const storeUrl = (id) => `https://store.steampowered.com/app/${id}/`;
const imageUrl = (id) => `https://cdn.akamai.steamstatic.com/steam/apps/${id}/header.jpg`;

function renderGames() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const visibleGames = games.filter((game) => {
    const matchesGenre = activeFilter === 'All' || game.genres.includes(activeFilter);
    const matchesSearch = `${game.name} ${game.genres.join(' ')}`.toLocaleLowerCase().includes(query);
    return matchesGenre && matchesSearch;
  });

  resultCount.textContent = visibleGames.length;
  emptyState.hidden = visibleGames.length !== 0;
  grid.hidden = visibleGames.length === 0;
  grid.innerHTML = visibleGames.map((game, index) => `
    <article class="game-card" data-game-id="${game.id}" tabindex="0" role="button" aria-label="View details for ${game.name}" style="animation-delay:${Math.min(index * 35, 280)}ms">
      <div class="card-image-wrap">
        <img class="card-image" src="${imageUrl(game.id)}" alt="${game.name} game artwork" loading="lazy" onerror="this.style.visibility='hidden'">
        <span class="free-badge">FREE TO PLAY</span>
      </div>
      <div class="card-content">
        <h3 class="card-title">${game.name}</h3>
        <div class="card-genres">${game.genres.map((genre) => `<span class="genre-tag">${genre}</span>`).join('')}</div>
        <div class="card-bottom">
          <span class="card-price"><strong>FREE</strong> <span aria-hidden="true">·</span> Steam</span>
          <a class="play-button" href="${storeUrl(game.id)}" target="_blank" rel="noopener noreferrer" aria-label="Play ${game.name} free on Steam" data-play-link>Play Free on Steam <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>`).join('');
}

function openGameDialog(game) {
  document.querySelector('#dialog-image').src = imageUrl(game.id);
  document.querySelector('#dialog-image').alt = `${game.name} game artwork`;
  document.querySelector('#dialog-title').textContent = game.name;
  document.querySelector('#dialog-tags').innerHTML = game.genres.map((genre) => `<span class="genre-tag">${genre}</span>`).join('');
  document.querySelector('#dialog-description').textContent = game.description;
  document.querySelector('#dialog-play').href = storeUrl(game.id);
  dialog.showModal();
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderGames();
  });
});

searchInput.addEventListener('input', renderGames);
resetButton.addEventListener('click', () => {
  activeFilter = 'All';
  searchInput.value = '';
  filters.forEach((button) => {
    const selected = button.dataset.filter === 'All';
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderGames();
  searchInput.focus();
});

grid.addEventListener('click', (event) => {
  if (event.target.closest('[data-play-link]')) return;
  const card = event.target.closest('[data-game-id]');
  if (card) openGameDialog(games.find((game) => game.id === Number(card.dataset.gameId)));
});
grid.addEventListener('keydown', (event) => {
  if (event.target.closest('[data-play-link]')) return;
  const card = event.target.closest('[data-game-id]');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    openGameDialog(games.find((game) => game.id === Number(card.dataset.gameId)));
  }
});
dialogClose.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && dialog.open) dialog.close();
});

renderGames();
