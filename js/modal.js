function openMovieModal(movieId) {
  const movie = findMovieById(movieId);
  if (!movie) return;

  addToHistory(movie);

  const modal = document.getElementById("movieModal");
  const modalBody = document.getElementById("modalBody");

  const allMovies = [...moviesData, ...tvShowsData];
  const relatedMovies = allMovies
    .filter((m) => m.id !== movieId)
    .sort(() => 0.5 - Math.random())
    .slice(0, 6);

  modalBody.innerHTML = `
        <div class="modal-hero">
            <img src="${movie.image}" alt="${
    movie.title
  }" class="modal-hero-image">
            <div class="modal-hero-overlay"></div>
            <div class="modal-hero-content">
                <h2 class="modal-title">${movie.title}</h2>
                <div class="modal-meta">
                    ${
                      movie.rating
                        ? `
                        <div class="modal-meta-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <span>${movie.rating}</span>
                        </div>
                    `
                        : ""
                    }
                    ${
                      movie.year
                        ? `
                        <div class="modal-meta-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            <span>${movie.year}</span>
                        </div>
                    `
                        : ""
                    }
                    ${
                      movie.genre
                        ? `
                        <span class="modal-meta-badge">${movie.genre}</span>
                    `
                        : ""
                    }
                    ${
                      movie.duration
                        ? `
                        <div class="modal-meta-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            <span>${movie.duration}</span>
                        </div>
                    `
                        : ""
                    }
                </div>
                <div class="modal-actions">
                    <button class="modal-btn modal-btn-primary" onclick="playMovie(${
                      movie.id
                    })">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                        Watch Now
                    </button>
                    <button class="modal-btn modal-btn-secondary" onclick="toggleWatchlist(${JSON.stringify(
                      movie
                    ).replace(/"/g, "&quot;")})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        Watchlist
                    </button>
                </div>
            </div>
        </div>
        <div class="modal-body">
            ${
              movie.description
                ? `
                <div class="modal-section">
                    <h3 class="modal-section-title">Overview</h3>
                    <p class="modal-description">${movie.description}</p>
                </div>
            `
                : ""
            }
            
            <div class="modal-section">
                <h3 class="modal-section-title">Related Titles</h3>
                <div class="modal-related">
                    ${relatedMovies
                      .map(
                        (related) => `
                        <div class="modal-related-card" onclick="openMovieModal(${
                          related.id
                        })">
                            <img src="${related.image}" alt="${related.title}">
                            <div class="modal-related-overlay"></div>
                            <div class="modal-related-info">
                                <p class="modal-related-title">${
                                  related.title
                                }</p>
                                ${
                                  related.rating
                                    ? `
                                    <div class="modal-related-meta">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="#fbbf24">
                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                                        </svg>
                                        <span>${related.rating}</span>
                                    </div>
                                `
                                    : ""
                                }
                            </div>
                            <button class="play-btn" data-id="${
                              related.id
                            }" aria-label="Play ${related.title.replace(
                          /\"/g,
                          "&quot;"
                        )}">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.14)" stroke-width="1" fill="none" />
                                    <polygon points="10 8 16 12 10 16" fill="white" />
                                </svg>
                            </button>
                        </div>
                    `
                      )
                      .join("")}
                </div>
            </div>
        </div>
    `;

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("movieModal");
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

function playMovie(movieId) {
  closeModal();
  showToast("Playing movie...");
}

function findMovieById(id) {
  const allContent = [...moviesData, ...tvShowsData];
  return allContent.find((item) => item.id === id);
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeModal();
  }
});
