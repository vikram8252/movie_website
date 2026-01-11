 // Dictionary API (no API key required)
    const DICTIONARY_API = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

    const queryEl = document.getElementById('query');
    const searchBtn = document.getElementById('searchBtn');
    const resultsEl = document.getElementById('results');
    const messageEl = document.getElementById('message');
    const sortEl = document.getElementById('sort');

    let movies = [];

    // Demo data (used when API key is missing or before first search)
    const demoMovies = [
      {
        Title: "Inception",
        Year: "2010",
        Genre: "Action, Sci-Fi",
        Plot: "A thief who steals corporate secrets through dream-sharing technology is given an inverse task of planting an idea.",
        imdbRating: "8.8",
        Poster: "https://m.media-amazon.com/images/M/MV5BMmViMGU5MDQtZDJkZi00YzZhLTg5YjEtN2E1ZGM3ZGU2ODk2XkEyXkFqcGc@._V1_SX300.jpg"
      },
      {
        Title: "Interstellar",
        Year: "2014",
        Genre: "Adventure, Drama, Sci-Fi",
        Plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        imdbRating: "8.7",
        Poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODFhXkEyXkFqcGc@._V1_SX300.jpg"
      },
      {
        Title: "The Dark Knight",
        Year: "2008",
        Genre: "Action, Crime, Drama",
        Plot: "Batman faces the Joker, a criminal mastermind who plunges Gotham City into chaos.",
        imdbRating: "9.0",
        Poster: "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzktNmQyMS00YzQzLTg3YzUtNzY3ZDJmYzE3N2FhXkEyXkFqcGc@._V1_SX300.jpg"
      },
      {
        Title: "Avengers: Endgame",
        Year: "2019",
        Genre: "Action, Adventuree, Drama",
        Plot: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions.",
        imdbRating: "8.4",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg"
      }
    ];

    searchBtn.addEventListener('click', searchMovies);

    // Load demo data on first load
    window.addEventListener('load', () => {
      movies = demoMovies;
      render(movies);
    });
    queryEl.addEventListener('keydown', (e) => e.key === 'Enter' && searchMovies());
    sortEl.addEventListener('change', applySort);

    async function searchMovies() {
      const q = queryEl.value.trim();
      messageEl.textContent = '';
      resultsEl.innerHTML = '';
      movies = [];

      if (!q) {
        alert('Please enter a word');
        return;
      }

      try {
        const res = await fetch(`${DICTIONARY_API}${encodeURIComponent(q)}`);
        const data = await res.json();

        if (!Array.isArray(data)) {
          messageEl.textContent = 'Word not found.';
          return;
        }

        movies = data.map(entry => ({
          Title: entry.word,
          Year: entry.phonetic || '',
          Genre: entry.meanings?.[0]?.partOfSpeech || 'N/A',
          Plot: entry.meanings?.[0]?.definitions?.[0]?.definition || '',
          imdbRating: entry.meanings?.length || '',
          Poster: ''
        }));

        render(movies);
      } catch (err) {
        messageEl.textContent = 'Something went wrong. Please try again.';
      }
    }

    function applySort() {
      const v = sortEl.value;
      if (!v) return render(movies);
      const sorted = [...movies].sort((a, b) => {
        const yearA = parseInt(a.Year) || 0;
        const yearB = parseInt(b.Year) || 0;
        const rateA = parseFloat(a.imdbRating) || 0;
        const rateB = parseFloat(b.imdbRating) || 0;
        if (v === 'year_desc') return yearB - yearA;
        if (v === 'year_asc') return yearA - yearB;
        if (v === 'rating_desc') return rateB - rateA;
        if (v === 'rating_asc') return rateA - rateB;
        return 0;
      });
      render(sorted);
    }

    function render(list) {
      resultsEl.innerHTML = list.map(m => `
        <article class="card">
          <div class="poster">
            ${m.Poster && m.Poster !== 'N/A' ? `<img src="${m.Poster}" alt="${m.Title}"/>` : '<span class="muted">No Image</span>'}
          </div>
          <div class="content">
            <div class="title">${m.Title}</div>
            <div class="meta">
              <span class="badge">${m.Year}</span>
              <span class="badge">${m.Genre || 'N/A'}</span>
              <span class="rating">⭐ ${m.imdbRating || 'N/A'}</span>
            </div>
            <div class="plot">${m.Plot || ''}</div>
          </div>
        </article>
      `).join('');
    }
  