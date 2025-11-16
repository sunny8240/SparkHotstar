let currentCategoryFilter = '';

function navigateTo(page) {
    updateActiveNav(page);
    
    const footer = document.getElementById('footer');
    const navbar = document.getElementById('navbar');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (page === 'login' || page === 'register') {
        footer.style.display = 'none';
        navbar.style.display = 'none';
        mobileNav.style.display = 'none';
    } else {
        footer.style.display = 'block';
        navbar.style.display = 'block';
        mobileNav.style.display = 'flex';
    }
    
    window.scrollTo(0, 0);
    
    const pageContent = document.getElementById('pageContent');
    
    switch(page) {
        case 'home':
            loadHomePage(pageContent);
            break;
        case 'search':
            loadSearchPage(pageContent);
            break;
        case 'tv':
            loadTVPage(pageContent);
            break;
        case 'movies':
            loadMoviesPage(pageContent, currentCategoryFilter);
            break;
        case 'sports':
            loadSportsPage(pageContent);
            break;
        case 'category':
            loadCategoryPage(pageContent);
            break;
        case 'myspace':
            loadMySpacePage(pageContent);
            break;
        case 'subscription':
            loadSubscriptionPage(pageContent);
            break;
        case 'login':
            loadLoginPage(pageContent);
            break;
        case 'register':
            loadRegisterPage(pageContent);
            break;
        default:
            loadHomePage(pageContent);
    }

    
    try { setTimeout(() => { if (typeof convertMakeHorizontal === 'function') convertMakeHorizontal(); }, 60); } catch (e) {}
}

function updateActiveNav(page) {
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.page === page) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
        if (item.dataset.page === page) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

function showSectionLoader(container) {
    container.innerHTML = `
        <div class="section-loader">
            <div class="loader-spinner">
                <div class="loader-ring-outer"></div>
                <div class="loader-ring-inner"></div>
                <div class="loader-dot"></div>
            </div>
        </div>
    `;
}

function loadHomePage(container) {
    showSectionLoader(container);
    
    setTimeout(() => {
        container.innerHTML = `
            <div class="hero-section">
                <div class="hero-bg" style="background-image: url('assect/hero.avif');"></div>
                <div class="hero-overlay"></div>
                <div class="hero-content">
                    <h1 class="hero-title">Unlimited Entertainment.</h1>
                    <p class="hero-subtitle">Anytime. Anywhere.</p>
                    <div class="hero-buttons">
                        <button class="btn btn-primary" onclick="navigateTo('movies')">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                                <polygon points="5 3 19 12 5 21 5 3"></polygon>
                            </svg>
                            Watch Now
                        </button>
                        <button class="btn btn-secondary">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="12" y1="16" x2="12" y2="12"></line>
                                <line x1="12" y1="8" x2="12.01" y2="8"></line>
                            </svg>
                            More Info
                        </button>
                    </div>
                </div>
                <div class="scroll-indicator">
                    <div class="scroll-indicator-box">
                        <div class="scroll-indicator-dot"></div>
                    </div>
                </div>
            </div>
            <div class="container" style="margin-top: -4rem; padding-top: 1rem; position: relative; z-index: 12;">
                <div id="homeCarousels"></div>
            </div>
        `;
        
        const carouselsContainer = document.getElementById('homeCarousels');
        
        
        const trendingDiv = document.createElement('div');
        trendingDiv.style.marginBottom = '2rem';
        trendingDiv.innerHTML = '<h2 class="section-title" style="margin-bottom: 1rem;">Trending Now</h2><div id="trendingCarousel"></div>';
        carouselsContainer.appendChild(trendingDiv);
        createHotstarCarouselSection('', moviesData, 'trendingCarousel');
        
        
        const newDiv = document.createElement('div');
        newDiv.style.marginBottom = '2rem';
        newDiv.innerHTML = '<h2 class="section-title" style="margin-bottom: 1rem;">New Releases</h2><div id="newCarousel"></div>';
        carouselsContainer.appendChild(newDiv);
        createHotstarCarouselSection('', [...moviesData].reverse(), 'newCarousel');
        
        
        const topDiv = document.createElement('div');
        topDiv.style.marginBottom = '2rem';
        topDiv.innerHTML = '<h2 class="section-title" style="margin-bottom: 1rem;">Top Rated</h2><div id="topCarousel"></div>';
        carouselsContainer.appendChild(topDiv);
        createHotstarCarouselSection('', moviesData.slice(1), 'topCarousel');
        
        
        const continueDiv = document.createElement('div');
        continueDiv.style.marginBottom = '2rem';
        continueDiv.innerHTML = '<h2 class="section-title" style="margin-bottom: 1rem;">Continue Watching</h2><div id="continueCarousel"></div>';
        carouselsContainer.appendChild(continueDiv);
        createHotstarCarouselSection('', moviesData.slice(2), 'continueCarousel');
    }, 1200);
}

function loadSearchPage(container) {
    container.innerHTML = `
        <div class="container" style="padding-top: 8rem; padding-bottom: 3rem;">
            
            <div style="max-width: 820px; margin: 0 auto 3rem;">
                <div class="search-box">
                    <svg class="search-icon" width="24" height="24" viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="8" stroke-width="2" stroke="white" fill="none"></circle>
                        <line x1="20" y1="20" x2="16" y2="16" stroke="white" stroke-width="2"></line>
                    </svg>

                    <input type="text"
                           id="searchInput"
                           placeholder="Search movies, shows or sports..."
                           oninput="handleSearch()"
                           class="search-input">
                </div>
            </div>

            <div style="margin-bottom: 3rem;">
                <h2 class="section-title">Trending Searches</h2>
                <div class="search-tags">
                    ${['Action', 'Comedy', 'Marvel', 'Thriller', 'Sci-Fi', 'Romance', 'Documentary', 'Animation']
                        .map(tag => `<button class="search-tag" onclick="tagSearch('${tag}')">${tag}</button>`).join('')}
                </div>
            </div>

            <div>
                <h2 class="section-title">Search Results</h2>
                <div id="searchResults"></div>
            </div>
        </div>
    `;

    createCarouselSection('', moviesData, 'searchResults');
}
function handleSearch() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    const resultsContainer = document.getElementById("searchResults");

    if (query.length < 2) {
        resultsContainer.innerHTML = "";
        createCarouselSection('', moviesData, 'searchResults');
        return;
    }

    const results = moviesData.filter(movie =>
        movie.title.toLowerCase().includes(query) ||
        movie.genre.toLowerCase().includes(query)
    );

    resultsContainer.innerHTML = "";

    if (results.length > 0) {
        createCarouselSection('', results, 'searchResults');
    } else {
        resultsContainer.innerHTML = `
            <p style="text-align:center; color:#b0b0b0; padding:2rem;">No results found</p>
        `;
    }
}

function tagSearch(term) {
    document.getElementById("searchInput").value = term;
    handleSearch();
}

function loadTVPage(container) {
    showSectionLoader(container);
    
    setTimeout(() => {
        container.innerHTML = `
            <div class="container" style="padding-top: 8rem; padding-bottom: 3rem;">
                <div style="margin-bottom: 3rem;">
                    <h1 class="gradient-text" style="font-size: 3rem; margin-bottom: 1rem;">Live TV & Shows</h1>
                    <p style="font-size: 1.25rem; color: #b0b0b0;">Watch your favorite channels and series live</p>
                </div>
                
                <div style="margin-bottom: 4rem;">
                    <div class="live-section-header">
                        <h2 class="section-title" style="margin: 0;">Live Now</h2>
                    </div>
                    <div class="grid grid-4">
                        ${liveChannelsData.map(channel => `
                            <div class="tv-channel-card">
                                <img src="${channel.image}" alt="${channel.name}">
                                <div class="tv-channel-overlay"></div>
                                ${channel.isLive ? '<div class="tv-channel-live">?? LIVE</div>' : ''}
                                <div class="tv-channel-content">
                                    <h3 class="tv-channel-name">${channel.name}</h3>
                                    <div>
                                        ${channel.currentShow ? `
                                            <div class="tv-channel-now-playing">
                                                <p class="tv-channel-now-playing-label">Now Playing</p>
                                                <p class="tv-channel-now-playing-title">${channel.currentShow}</p>
                                            </div>
                                        ` : ''}
                                        <button class="tv-channel-btn">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                                                <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                            </svg>
                                            Watch Live
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div id="tvShowsCarousels"></div>
            </div>
        `;
        
        createCarouselSection('Trending TV Shows', tvShowsData, 'tvShowsCarousels');
        createCarouselSection('Popular Series', [...tvShowsData].reverse(), 'tvShowsCarousels');
        createCarouselSection('Recently Added', tvShowsData.slice(1), 'tvShowsCarousels');
    }, 1000);
}

function loadMoviesPage(container, categoryFilter = '') {
    showSectionLoader(container);
    
    setTimeout(() => {
        const filteredMovies = categoryFilter 
            ? moviesData.filter(m => m.genre === categoryFilter)
            : moviesData;
        
        container.innerHTML = `
            <div class="container" style="padding-top: 8rem; padding-bottom: 3rem;">
                <div style="margin-bottom: 3rem;">
                    <h1 class="gradient-text" style="font-size: 3rem; margin-bottom: 1rem;">
                        Movies${categoryFilter ? ' - ' + categoryFilter : ''}
                    </h1>
                    <p style="font-size: 1.25rem; color: #b0b0b0;">Discover the best movies from around the world</p>
                </div>
                
                <div style="margin-bottom: 3rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c000ff" stroke-width="2">
                            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                        </svg>
                        <h2 class="section-title" style="margin: 0;">Filters</h2>
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: 1rem;">
                        <select class="input-field" style="width: auto; padding: 0.75rem 2rem 0.75rem 1rem;" onchange="filterByCategory(this.value)">
                            <option value="">All Genres</option>
                            ${['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Thriller', 'Romance', 'Horror'].map(genre => 
                                `<option value="${genre}" ${categoryFilter === genre ? 'selected' : ''}>${genre}</option>`
                            ).join('')}
                        </select>
                    </div>
                </div>
                
                <div id="moviesCarousels"></div>
            </div>
        `;
        
        const carouselsContainer = document.getElementById('moviesCarousels');

        if (!filteredMovies || filteredMovies.length === 0) {
            carouselsContainer.innerHTML = `
                <div class="no-results" style="text-align:center; padding:3rem; color:#b0b0b0;">
                    <p style="font-size:1.125rem; margin-bottom:1rem;">No movies available in this category right now.</p>
                    <p style="margin-bottom:1.25rem;">Try another category or browse all movies.</p>
                    <div style="display:flex; gap:0.75rem; justify-content:center;">
                        <button class="btn btn-secondary" onclick="(function(){ currentCategoryFilter = ''; navigateTo('movies'); })()">Show All Movies</button>
                        <button class="btn btn-primary" onclick="navigateTo('home')">Go Home</button>
                    </div>
                </div>
            `;
        } else {
            createCarouselSection('Trending Now', filteredMovies, 'moviesCarousels');
            createCarouselSection('New Releases', [...filteredMovies].reverse(), 'moviesCarousels');
            createCarouselSection('Top Rated', filteredMovies.slice(1), 'moviesCarousels');
        }
    }, 1000);
}

function filterByCategory(category) {
    currentCategoryFilter = category;
    navigateTo('movies');
}

function filterByCategory(category) {
    navigateTo('movies');
}


function navigateToCategory(categoryName) {
    try {
        if (typeof categoryName === 'string') {
            currentCategoryFilter = categoryName;
        } else {
            currentCategoryFilter = '';
        }
        navigateTo('movies');
    } catch (e) {
        console.error('navigateToCategory error', e);
    }
}


