function createCinematicCard(movie) {
    const card = document.createElement('div');
    card.className = 'carousel-item';
    
    card.innerHTML = `
        <div class="cinematic-card has-play" onclick="openMovieModal(${movie.id})">
            <img src="${movie.image}" alt="${movie.title}" loading="lazy">
            <div class="card-overlay"></div>
            <div class="card-glow"></div>
            <div class="card-shine"></div>
            
            ${movie.rating ? `
                <div class="card-rating">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <span>${movie.rating}</span>
                </div>
            ` : ''}

            <button class="play-btn" data-id="${movie.id}" aria-label="Play ${movie.title.replace(/\"/g, '&quot;')}">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.14)" stroke-width="1" fill="none" />
                    <polygon points="10 8 16 12 10 16" fill="white" />
                </svg>
            </button>

            <div class="card-info">
                <h3 class="card-title">${movie.title}</h3>
                <p class="card-meta">${movie.year || ''}${movie.year && movie.genre ? ' • ' : ''}${movie.genre || ''}</p>
            </div>
        </div>
    `;
    
    return card;
}


function createHotstarCard(movie) {
    const card = document.createElement('div');
    card.className = 'hotstar-card';
    
    card.innerHTML = `
        <div class="hotstar-card-inner" onclick="openMovieModal(${movie.id})">
            <img src="${movie.image}" alt="${movie.title}" loading="lazy" />
            <div class="hotstar-card-overlay"></div>
            ${movie.rating ? `
                <div class="hotstar-card-rating">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <span>${movie.rating}</span>
                </div>
            ` : ''}
            <button class="hotstar-card-play" data-id="${movie.id}" onclick="openMovieModal(${movie.id}); event.stopPropagation();" aria-label="Play ${movie.title.replace(/\"/g, '&quot;')}">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.14)" stroke-width="1" fill="none" />
                    <polygon points="10 8 16 12 10 16" fill="white" />
                </svg>
            </button>
            <div class="hotstar-card-info">
                <h3 class="hotstar-card-title">${movie.title}</h3>
                <p class="hotstar-card-meta">${movie.year || ''}${movie.year && movie.genre ? ' • ' : ''}${movie.genre || ''}</p>
            </div>
        </div>
    `;
    
    return card;
}


function createHotstarCarouselSection(title, items, containerId = null) {
    const section = document.createElement('section');
    section.className = 'hotstar-carousel-section';
    
    const sectionId = 'hotstar-' + Math.random().toString(36).substring(7);
    
    section.innerHTML = `
        <div class="hotstar-carousel-header">
            <h2 class="hotstar-carousel-title">${title}</h2>
        </div>
        <div class="hotstar-carousel-container">
            <button class="hotstar-carousel-arrow left" data-target="${sectionId}" data-dir="left" aria-label="Previous">
                <svg viewBox="0 0 24 24"><path d="M15 18L9 12l6-6"/></svg>
            </button>
            <div class="hotstar-carousel-track scrollbar-hide make-horizontal" id="${sectionId}"></div>
            <button class="hotstar-carousel-arrow right" data-target="${sectionId}" data-dir="right" aria-label="Next">
                <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
            </button>
        </div>
    `;
    
    const track = section.querySelector('.hotstar-carousel-track');
    
    
    items.forEach(item => {
        const el = createHotstarCard(item);
        try { el.setAttribute('data-min-width', '180px'); } catch (e) {}
        track.appendChild(el);
    });
    
    
    items.slice(0, 3).forEach(item => {
        const clone = createHotstarCard(item);
        try { clone.setAttribute('data-min-width', '180px'); } catch (e) {}
        track.appendChild(clone);
    });
    
    
    items.slice(-3).reverse().forEach(item => {
        const cloneFirst = createHotstarCard(item);
        try { cloneFirst.setAttribute('data-min-width', '180px'); } catch (e) {}
        track.insertBefore(cloneFirst, track.firstChild);
    });
    
    if (containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.appendChild(section);
            
            try { setTimeout(() => { if (typeof convertMakeHorizontal === 'function') convertMakeHorizontal(); }, 60); } catch (e) {}
        }
    }
    
    return section;
}

function createCarouselSection(title, items, containerId = null) {
    const section = document.createElement('section');
    section.className = 'carousel-section';
    
    
    const baseId = title && title.trim().length ? title.toLowerCase().replace(/\s+/g, '-') : 'carousel';
    const sectionId = (typeof containerId === 'string' && containerId.trim().length)
        ? `${containerId}-${Math.random().toString(36).substring(2,8)}`
        : `${baseId}-${Math.random().toString(36).substring(2,8)}`;
    
    section.innerHTML = `
        <div class="carousel-header">
            <h2 class="carousel-title">${title}</h2>
        </div>
        <div class="carousel-container">
            <button class="carousel-nav-btn hotstar-carousel-arrow left" data-target="${sectionId}" data-dir="left" aria-label="Scroll left">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </button>
            <button class="carousel-nav-btn hotstar-carousel-arrow right" data-target="${sectionId}" data-dir="right" aria-label="Scroll right">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </button>
            <div class="carousel-track scrollbar-hide make-horizontal" id="${sectionId}"></div>
        </div>
    `;
    
    const track = section.querySelector('.carousel-track');
    items.forEach(item => {
        const el = createCinematicCard(item);
        
        try { el.setAttribute('data-min-width', '15rem'); } catch (e) {}
        track.appendChild(el);
    });
    
    if (containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.appendChild(section);
            
            try { setTimeout(() => { if (typeof convertMakeHorizontal === 'function') convertMakeHorizontal(); }, 60); } catch (e) {}
        }
    }
    
    return section;
}

function scrollCarousel(trackId, direction) {
    const track = document.getElementById(trackId);
    if (!track) return;

    const scrollAmount = direction === 'left' ? -800 : 800;
    smoothScroll(track, scrollAmount, 520);
}

function scrollHotstarCarousel(trackId, direction) {
    const track = document.getElementById(trackId);
    if (!track) return;
    
    const card = track.querySelector('.hotstar-card');
    if (!card) return;
    
    const gap = parseFloat(getComputedStyle(track).gap || 16);
    const cardWidth = card.getBoundingClientRect().width + gap;
    const scrollAmount = cardWidth * 2 * (direction === 'left' ? -1 : 1);
    
    smoothScroll(track, scrollAmount, 520);
}


function smoothScroll(container, delta, duration = 480) {
    try {
        
        container.scrollBy({ left: delta, behavior: 'smooth' });
        return;
    } catch (e) {
        
    }

    const start = container.scrollLeft;
    const goal = start + delta;
    const startTime = performance.now();

    function ease(t) { return 1 - Math.pow(1 - t, 3); }

    function step(now) {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        container.scrollLeft = start + (goal - start) * ease(t);
        if (t < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

document.addEventListener('DOMContentLoaded', function() {
    const carouselTracks = document.querySelectorAll('.carousel-track');
    
    carouselTracks.forEach(track => {
        let isDown = false;
        let startX;
        let scrollLeft;
        
        track.addEventListener('mousedown', (e) => {
            isDown = true;
            track.style.cursor = 'grabbing';
            startX = e.pageX - track.offsetLeft;
            scrollLeft = track.scrollLeft;
        });
        
        track.addEventListener('mouseleave', () => {
            isDown = false;
            track.style.cursor = 'grab';
        });
        
        track.addEventListener('mouseup', () => {
            isDown = false;
            track.style.cursor = 'grab';
        });
        
        track.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - track.offsetLeft;
            const walk = (x - startX) * 2;
            track.scrollLeft = scrollLeft - walk;
        });
    });

    
    const hotstarTracks = document.querySelectorAll('.hotstar-carousel-track');
    hotstarTracks.forEach(track => {
        let isDown = false;
        let startX;
        let scrollLeft;
        
        track.addEventListener('pointerdown', (e) => {
            isDown = true;
            track.classList.add('is-dragging');
            startX = e.clientX;
            scrollLeft = track.scrollLeft;
            track.setPointerCapture(e.pointerId);
        });
        
        track.addEventListener('pointermove', (e) => {
            if (!isDown) return;
            const dx = e.clientX - startX;
            track.scrollLeft = scrollLeft - dx;
        });
        
        track.addEventListener('pointerup', (e) => {
            isDown = false;
            track.classList.remove('is-dragging');
            try { track.releasePointerCapture(e.pointerId); } catch (_) {}
        });
        
        track.addEventListener('pointercancel', () => {
            isDown = false;
            track.classList.remove('is-dragging');
        });
        
        
        function checkAndResetScroll() {
            const maxScroll = track.scrollWidth - track.clientWidth;
            const threshold = track.clientWidth * 0.5;
            
            if (track.scrollLeft >= maxScroll - threshold) {
                const card = track.querySelector('.hotstar-card');
                const cardWidth = card ? card.getBoundingClientRect().width + 16 : 196;
                const scrollPos = moviesData.length * cardWidth;
                track.scrollLeft = scrollPos;
            } else if (track.scrollLeft <= threshold) {
                const card = track.querySelector('.hotstar-card');
                const cardWidth = card ? card.getBoundingClientRect().width + 16 : 196;
                track.scrollLeft = moviesData.length * cardWidth - threshold;
            }
        }
        
        track.addEventListener('scroll', debounce(checkAndResetScroll, 100));
    });

    
    document.addEventListener('click', (e) => {
        const btn = e.target.closest && e.target.closest('.carousel-nav-btn');
        if (!btn) {
            const hotstarBtn = e.target.closest && e.target.closest('.hotstar-carousel-arrow');
            if (!hotstarBtn) return;
            const target = hotstarBtn.dataset.target;
            const dir = hotstarBtn.dataset.dir;
            if (target && dir) scrollHotstarCarousel(target, dir);
            return;
        }
        const target = btn.dataset.target;
        const dir = btn.dataset.dir;
        if (target && dir) scrollCarousel(target, dir);
    });
});

function debounce(fn, wait) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
}


