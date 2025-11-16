function loadSportsPage(container) {
  showSectionLoader(container);

  setTimeout(() => {
    container.innerHTML = `
            <div class="container" style="padding-top: 8rem; padding-bottom: 3rem;">
                <div class="glass-effect" style="padding: 3rem; border-radius: 1.5rem; margin-bottom: 4rem; position: relative; overflow: hidden;">
                    <div style="position: absolute; inset: 0; background: linear-gradient(to right, #dc2626, #c000ff, #0078ff); opacity: 0.7;"></div>
                    <div style="position: absolute; inset: 0; background-image: url('assect/sports/sportBack.jpg'); background-size: cover; background-position: center; opacity: 0.3;"></div>
                    <div style="position: relative; z-index: 10;">
                        <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="#fbbf24">
                                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                                <path d="M4 22h16"></path>
                                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" fill="#fbbf24"></path>
                            </svg>
                            <h1 class="gradient-text" style="font-size: 3rem; margin: 0;">Live Sports</h1>
                        </div>
                        <p style="font-size: 1.25rem; color: #b0b0b0;">Never miss a moment of the action</p>
                    </div>
                </div>
                
                <div style="margin-bottom: 4rem;">
                    <div class="live-section-header">
                        <h2 class="section-title" style="margin: 0;">Live Now</h2>
                    </div>
                    <div class="grid grid-2">
                        ${sportsData.liveMatches
                          .map(
                            (match) => `
                            <div class="sports-card">
                                <img src="${match.image}" alt="${match.sport}">
                                <div class="sports-card-overlay"></div>
                                <div class="sports-card-badge">${
                                  match.sport
                                }</div>
                                ${
                                  match.isLive
                                    ? '<div class="sports-card-live">LIVE</div>'
                                    : ""
                                }
                                <div class="sports-card-content">
                                    <div class="sports-card-teams">
                                        <div class="sports-card-team">
                                            <span class="sports-card-team-name">${
                                              match.team1
                                            }</span>
                                            ${
                                              match.score1
                                                ? `<span class="sports-card-score">${match.score1}</span>`
                                                : ""
                                            }
                                        </div>
                                        ${
                                          match.team2
                                            ? `
                                            <div class="sports-card-divider">
                                                <div class="sports-card-divider-line"></div>
                                                <span class="sports-card-vs">VS</span>
                                                <div class="sports-card-divider-line"></div>
                                            </div>
                                            <div class="sports-card-team">
                                                <span class="sports-card-team-name">${
                                                  match.team2
                                                }</span>
                                                ${
                                                  match.score2
                                                    ? `<span class="sports-card-score">${match.score2}</span>`
                                                    : ""
                                                }
                                            </div>
                                        `
                                            : ""
                                        }
                                    </div>
                                    <div class="sports-card-actions">
                                        <button class="sports-card-btn">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                                                <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                            </svg>
                                            Watch Live
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `
                          )
                          .join("")}
                    </div>
                </div>
                
                <div>
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0078ff" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <h2 class="section-title" style="margin: 0;">Upcoming Matches</h2>
                    </div>
                    <div class="grid grid-4">
                        ${sportsData.upcomingMatches
                          .map(
                            (match) => `
                            <div class="sports-card" style="height: 20rem;">
                                <img src="${match.image}" alt="${match.sport}">
                                <div class="sports-card-overlay"></div>
                                <div class="sports-card-badge">${
                                  match.sport
                                }</div>
                                <div style="position: absolute; top: 1rem; right: 1rem; padding: 0.5rem 0.75rem; background: rgba(0, 0, 0, 0.7); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 50px; font-size: 0.875rem;">
                                    ${match.time}
                                </div>
                                <div class="sports-card-content">
                                    <div class="sports-card-teams">
                                        <div class="sports-card-team">
                                            <span class="sports-card-team-name">${
                                              match.team1
                                            }</span>
                                        </div>
                                        ${
                                          match.team2
                                            ? `
                                            <div class="sports-card-divider">
                                                <div class="sports-card-divider-line"></div>
                                                <span class="sports-card-vs">VS</span>
                                                <div class="sports-card-divider-line"></div>
                                            </div>
                                            <div class="sports-card-team">
                                                <span class="sports-card-team-name">${match.team2}</span>
                                            </div>
                                        `
                                            : ""
                                        }
                                    </div>
                                    <div class="sports-card-actions">
                                        <button class="sports-card-btn" style="flex: initial;">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                                            </svg>
                                            Set Reminder
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `
                          )
                          .join("")}
                    </div>
                </div>
            </div>
        `;
  }, 1000);
}

function loadCategoryPage(container) {
  showSectionLoader(container);

  setTimeout(() => {
    container.innerHTML = `
            <div class="container" style="padding-top: 8rem; padding-bottom: 3rem;">
                <div style="margin-bottom: 3rem;">
                    <h1 class="gradient-text" style="font-size: 3rem; margin-bottom: 1rem;">Browse by Category</h1>
                    <p style="font-size: 1.25rem; color: #b0b0b0;">Explore content by your favorite genres</p>
                </div>
                
                <div class="grid grid-4">
                    ${categoriesData
                      .map(
                        (category, idx) => `
                        <div class="category-card" onclick="navigateToCategory('${
                          category.name
                        }')" style="animation-delay: ${idx * 0.05}s;">
                            <div class="category-card-bg" style="background-image: url('${
                              category.image
                            }');"></div>
                            <div class="category-card-gradient" style="--gradient-start: var(--primary-purple); --gradient-end: var(--primary-blue);"></div>
                            <div class="category-card-overlay"></div>
                            <div class="category-card-pulse"></div>
                            <div class="category-card-content">
                                <div>
                                    <h3 class="category-card-title">${
                                      category.name
                                    }</h3>
                                    <p class="category-card-count">${
                                      category.count
                                    } titles</p>
                                </div>
                                <div class="category-card-arrow">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    `
                      )
                      .join("")}
                </div>
            </div>
        `;
  }, 1000);
}

function loadMySpacePage(container) {
  const user = getUser();

  if (!user) {
    container.innerHTML = `
            <div class="container" style="padding-top: 8rem; min-height: 80vh; display: flex; align-items: center; justify-content: center;">
                <div style="text-align: center;">
                    <h2 style="font-size: 2rem; margin-bottom: 1rem;">Please Login</h2>
                    <p style="color: #b0b0b0; margin-bottom: 2rem;">You need to login to access MySpace</p>
                    <button class="btn btn-primary" onclick="navigateTo('login')">Go to Login</button>
                </div>
            </div>
        `;
    return;
  }

  const watchHistory = getWatchHistory();
  const watchlist = getWatchlist();
  container.innerHTML = `
        <div class="container" style="padding-top: 7.5rem; padding-bottom: 3rem;">
            <div class="glass-effect" style="padding: 2.5rem; border-radius: 1.5rem; margin-bottom: 2.5rem; position: relative; overflow: hidden;">
                <div style="position: absolute; inset: 0; background: linear-gradient(135deg, rgba(192,0,255,0.12), rgba(0,120,255,0.12));"></div>
                <div style="position: relative; z-index: 10; display: grid; grid-template-columns: 120px 1fr; gap: 1.5rem; align-items: center;">
                    <div style="display:flex; align-items:center; gap:1rem;">
                        <div style="width: 96px; height: 96px; border-radius: 50%; background: linear-gradient(135deg, var(--primary-purple, #c000ff), var(--primary-blue, #0078ff)); padding: 0.35rem; box-shadow: 0 12px 40px rgba(192,0,255,0.12);">
                            <div style="width:100%; height:100%; border-radius:50%; background:#0b0b1f; display:grid; place-items:center;">
                                <img src="assect/logo.png" alt="Avatar" style="width:56px; height:56px; object-fit:contain;">
                            </div>
                        </div>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:0.5rem;">
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem;">
                            <div>
                                <h1 style="font-size:1.6rem; margin:0;">${user.name}</h1>
                                <p style="color:#b0b0b0; margin:0.25rem 0 0;">${user.email}</p>
                            </div>
                            <div style="display:flex; gap:0.75rem; align-items:center;">
                                <button onclick="navigateTo('subscription')" class="glass-effect" style="padding:0.5rem 1rem; border-radius:0.5rem; background:linear-gradient(90deg,var(--primary-purple,#c000ff),var(--primary-blue,#0078ff)); color:white; border:none; box-shadow:0 8px 30px rgba(192,0,255,0.12); cursor:pointer;">Manage</button>
                                <button onclick="logout()" class="glass-effect" style="padding:0.45rem 0.9rem; border-radius:0.5rem; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.06); color:white; cursor:pointer;">Logout</button>
                            </div>
                        </div>

                        <div style="display:flex; gap:1rem; margin-top:0.6rem;">
                            <div class="glass-effect" style="flex:1; padding:1rem; border-radius:12px; display:flex; flex-direction:column; gap:0.25rem;">
                                <span style="font-size:0.85rem; color:#b0b0b0;">Subscription</span>
                                <strong class="gradient-text">${user.subscription || 'Free'}</strong>
                                <small style="color:#9aa0a6;">Renewal: ${user.renewal || 'N/A'}</small>
                            </div>
                            <div class="glass-effect" style="flex:1; padding:1rem; border-radius:12px; display:flex; flex-direction:column; gap:0.25rem;">
                                <span style="font-size:0.85rem; color:#b0b0b0;">Watch Time</span>
                                <strong> ${Math.max(getWatchTime(), 0)} hrs</strong>
                                <small style="color:#9aa0a6;">Since joining</small>
                            </div>
                            <div class="glass-effect" style="width:12rem; padding:1rem; border-radius:12px; display:flex; flex-direction:column; gap:0.25rem; align-items:flex-end;">
                                <span style="font-size:0.85rem; color:#b0b0b0;">Saved</span>
                                <strong>${getWatchlist().length} titles</strong>
                                <small style="color:#9aa0a6;">Your watchlist</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div style="margin-bottom: 2.25rem;">
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:1rem;">
                    <div style="display:flex; gap:0.6rem; align-items:center;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c000ff" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <h2 class="section-title" style="margin:0;">Watch History</h2>
                    </div>
                    <div style="color:#9aa0a6; font-size:0.9rem;">Quick actions: <button type="button" class="glass-effect" style="margin-left:0.5rem; padding:0.5rem 1rem; border-radius:0.5rem; border:1px solid rgba(255,255,255,0.1); background:rgba(255,255,255,0.04); color:white; cursor:pointer;" onclick="clearWatchHistory()">Clear History</button></div>
                </div>
                <div id="watchHistoryCarousel"></div>
            </div>

            <div>
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:1rem;">
                    <div style="display:flex; gap:0.6rem; align-items:center;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c000ff" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        <h2 class="section-title" style="margin:0;">My Watchlist</h2>
                    </div>
                    <div style="color:#9aa0a6; font-size:0.9rem;">Saved items: <strong>${getWatchlist().length}</strong></div>
                </div>
                <div id="watchlistCarousel"></div>
            </div>
        </div>
    `;

  const historyData =
    watchHistory.length > 0 ? watchHistory : moviesData.slice(0, 4);
  const watchlistData = watchlist.length > 0 ? watchlist : moviesData.slice(2);

  createCarouselSection("", historyData, "watchHistoryCarousel");
  createCarouselSection("", watchlistData, "watchlistCarousel");
}

function loadLoginPage(container) {
  container.innerHTML = `
        <div style="min-height:100vh; background:linear-gradient(135deg, rgba(192,0,255,0.08), rgba(0,120,255,0.08)); display:flex; flex-direction:column; justify-content:center; align-items:center; padding:2rem 1rem;">
            <div class="container" style="max-width:900px; padding-top:2rem; padding-bottom:3rem;">
                <!-- Header Section -->
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                    <button type="button" onclick="navigateTo('home')" style="display:flex; align-items:center; gap:0.5rem; background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2); color:#fff; padding:0.6rem 1.2rem; border-radius:8px; cursor:pointer; font-size:0.95rem; font-weight:500; transition:all 0.3s ease;">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M19 12H5M12 19l-7-7 7-7"></path>
                        </svg>
                        Back to Home
                    </button>
                    <div></div>
                </div>
                <div style="text-align:center; margin-bottom:3rem;">
                    <div style="display:flex; justify-content:center; margin-bottom:1.5rem;">
                        <img src="assect/logo.png" alt="SparkHotstar" style="height:60px;">
                    </div>
                    <h1 class="gradient-text" style="font-size:3rem; margin:0 0 0.75rem 0; font-weight:700;">Welcome to SparkHotstar</h1>
                    <p style="color:#b8bcc3; font-size:1.1rem; margin:0; letter-spacing:0.3px;">Unlimited Entertainment Awaits You</p>
                </div>

                <!-- Main Content Grid -->
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:2.5rem; align-items:stretch;">
                    <!-- Left: QR Code Section -->
                    <div class="glass-effect" style="padding:2.5rem; border-radius:20px; display:flex; flex-direction:column; align-items:center; border:1px solid rgba(192,0,255,0.2);">
                        <div style="display:flex; align-items:center; justify-content:center; gap:0.75rem; margin-bottom:1.5rem; width:100%;">
                            <div style="width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg, #c000ff, #0078ff); display:flex; align-items:center; justify-content:center;">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                    <rect x="7" y="7" width="3" height="3"></rect>
                                    <rect x="14" y="7" width="3" height="3"></rect>
                                    <rect x="7" y="14" width="3" height="3"></rect>
                                    <path d="M14 14h3v3h-3z"></path>
                                </svg>
                            </div>
                            <h2 style="margin:0; font-size:1.4rem; font-weight:600;">Instant QR Login</h2>
                        </div>
                        <p style="color:#b8bcc3; margin-bottom:2rem; font-size:0.9rem; text-align:center; line-height:1.5;">Scan with your mobile device to login instantly</p>

                        <div style="background:#fff; padding:1.75rem; border-radius:14px; display:inline-block; margin-bottom:2rem; box-shadow:0 20px 60px rgba(0,0,0,0.4); border:2px solid rgba(0,0,0,0.05);">
                            <div id="qrCodeContainer" style="width:260px; height:260px; display:flex; align-items:center; justify-content:center;">
                                <div style="text-align:center; color:#999;">
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto; opacity:0.5;">
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                        <rect x="7" y="7" width="3" height="3"></rect>
                                        <rect x="14" y="7" width="3" height="3"></rect>
                                        <rect x="7" y="14" width="3" height="3"></rect>
                                        <path d="M14 14h3v3h-3z"></path>
                                    </svg>
                                    <p style="margin:0.75rem 0 0; font-size:0.85rem;">Loading...</p>
                                </div>
                            </div>
                        </div>

                        <div style="background:rgba(192,0,255,0.08); padding:1.25rem; border-radius:10px; width:100%; border:1px solid rgba(192,0,255,0.15); margin-top:auto;">
                            <p style="color:#b8bcc3; font-size:0.85rem; margin:0 0 0.75rem 0; text-align:center;">Use your phone camera to scan</p>
                            <button type="button" class="btn btn-secondary" onclick="regenerateQR()" style="width:100%; padding:0.75rem;">Generate New QR Code</button>
                        </div>
                    </div>

                    <!-- Right: Manual Login & Scanner -->
                    <div style="display:flex; flex-direction:column; gap:2rem;">
                        <!-- Manual Login Form -->
                        <div class="glass-effect" style="padding:2.5rem; border-radius:20px; border:1px solid rgba(192,0,255,0.2); display:flex; flex-direction:column;">
                            <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:2rem;">
                                <div style="width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg, #c000ff, #0078ff); display:flex; align-items:center; justify-content:center;">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                </div>
                                <h2 style="margin:0; font-size:1.4rem; font-weight:600;">Sign In</h2>
                            </div>
                            <form onsubmit="return handleLoginSubmit(event)" style="display:flex; flex-direction:column; gap:1.25rem;">
                                <div>
                                    <label class="input-label" style="display:block; margin-bottom:0.5rem; font-weight:500; font-size:0.9rem;">Email Address</label>
                                    <input type="email" id="loginEmail" class="input-field" placeholder="your@email.com" style="width:100%; padding:0.85rem 1rem; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:8px; color:#fff; font-size:0.95rem;" required>
                                </div>
                                <div>
                                    <label class="input-label" style="display:block; margin-bottom:0.5rem; font-weight:500; font-size:0.9rem;">Password</label>
                                    <input type="password" id="loginPassword" class="input-field" placeholder="Enter your password" style="width:100%; padding:0.85rem 1rem; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:8px; color:#fff; font-size:0.95rem;" required>
                                </div>
                                <button type="submit" class="btn btn-primary" style="width:100%; padding:0.85rem 1.6rem; font-weight:600; margin-top:0.5rem;">Sign In</button>
                            </form>

                            <div style="text-align:center; margin-top:1.5rem; border-top:1px solid rgba(255,255,255,0.1); padding-top:1.5rem;">
                                <p style="margin:0 0 1rem 0; color:#b8bcc3; font-size:0.9rem;">New to SparkHotstar?</p>
                                <button type="button" class="btn btn-secondary" onclick="navigateTo('register')" style="width:100%; padding:0.75rem 1.6rem; font-weight:500;">Create Account</button>
                            </div>
                        </div>

                        <!-- QR Scanner -->
                        <div class="glass-effect" style="padding:2.5rem; border-radius:20px; border:1px solid rgba(0,120,255,0.2);">
                            <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1.5rem;">
                                <div style="width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg, #0078ff, #c000ff); display:flex; align-items:center; justify-content:center;">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <path d="M12 6v6l4 2"></path>
                                    </svg>
                                </div>
                                <h3 style="margin:0; font-size:1.25rem; font-weight:600;">Scan QR Code</h3>
                            </div>
                            <p style="color:#b8bcc3; font-size:0.9rem; margin:0 0 1.5rem 0;">Use your device camera to scan</p>
                            <div style="background:rgba(0,0,0,0.3); border-radius:10px; padding:0.5rem; margin-bottom:1.5rem; border:1px solid rgba(255,255,255,0.1); overflow:hidden;">
                                <video id="qrVideo" autoplay muted playsinline style="width:100%; height:220px; border-radius:8px; background:#000; display:block; object-fit:cover;"></video>
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:0;">
                                <button id="startQrBtn" type="button" class="btn btn-secondary" style="width:100%; padding:0.75rem;">Start Camera</button>
                                <button id="stopQrBtn" type="button" class="btn btn-secondary" style="width:100%; padding:0.75rem; display:none;">Stop Camera</button>
                            </div>
                            <p id="qrHelp" style="color:#b8bcc3; margin:1rem 0 0 0; font-size:0.85rem; text-align:center; line-height:1.4;">Point camera at QR code to scan</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

  
  setTimeout(() => {
    loadQRCodeLibrary();
    generateLoginQR();
  }, 100);

  
  setTimeout(() => {
    const startBtn = document.getElementById('startQrBtn');
    const stopBtn = document.getElementById('stopQrBtn');
    const video = document.getElementById('qrVideo');
    
    if (!startBtn || !stopBtn || !video) return;

    let qrStream = null;
    let qrRaf = null;

    async function startQRScanner() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        const help = document.getElementById('qrHelp');
        if (help) help.textContent = 'Camera access not supported.';
        return;
      }

      const hasDetector = 'BarcodeDetector' in window;

      try {
        qrStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        video.srcObject = qrStream;
        await new Promise(resolve => {
          video.onloadedmetadata = () => {
            video.play();
            resolve();
          };
        });
        startBtn.style.display = 'none';
        stopBtn.style.display = 'inline-flex';

        if (hasDetector) {
          const detector = new BarcodeDetector({ formats: ['qr_code'] });
          const scan = async () => {
            if (!video || !qrStream) return;
            try {
              const barcodes = await detector.detect(video);
              if (barcodes && barcodes.length) {
                const val = barcodes[0].rawValue || '';
                if (val.includes('@')) {
                  if (typeof qrLogin === 'function') {
                    qrLogin(val);
                    if (typeof updateUserButton === 'function') updateUserButton();
                    if (typeof showToast === 'function') showToast('Logged in via QR: ' + val, 'success');
                    stopQRScanner();
                    setTimeout(() => { if (typeof navigateTo === 'function') navigateTo('home'); }, 600);
                    return;
                  }
                }
                const help = document.getElementById('qrHelp');
                if (help) help.textContent = 'Scanned: ' + String(val).slice(0, 60);
              }
            } catch (e) {
              console.warn('QR detect error:', e);
            }
            qrRaf = requestAnimationFrame(scan);
          };
          qrRaf = requestAnimationFrame(scan);
        }
      } catch (err) {
        console.error('Camera access error:', err);
        const help = document.getElementById('qrHelp');
        if (help) help.textContent = 'Camera access denied or not available.';
      }
    }

    function stopQRScanner() {
      try {
        if (qrRaf) {
          cancelAnimationFrame(qrRaf);
          qrRaf = null;
        }
        if (qrStream) {
          qrStream.getTracks().forEach(track => {
            try { track.stop(); } catch (e) { }
          });
          qrStream = null;
        }
        if (video) {
          video.pause();
          video.srcObject = null;
        }
      } catch (e) { console.warn('Stop scanner error:', e); }
      startBtn.style.display = 'inline-flex';
      stopBtn.style.display = 'none';
      const help = document.getElementById('qrHelp');
      if (help) help.textContent = 'Camera stopped. Click "Start Camera" to scan again.';
    }

    startBtn.addEventListener('click', startQRScanner);
    stopBtn.addEventListener('click', stopQRScanner);
  }, 100);
}

function loadQRCodeLibrary() {
  if (window.QRCode) return;
  
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
  script.onload = () => {
    if (typeof generateLoginQR === 'function') generateLoginQR();
  };
  document.head.appendChild(script);
}

function generateLoginQR() {
  if (!window.QRCode) {
    setTimeout(generateLoginQR, 200);
    return;
  }

  const container = document.getElementById('qrCodeContainer');
  if (!container) return;

  container.innerHTML = '';
  
  
  const loginToken = 'https://sparkhotstar.app/login?token=' + generateRandomToken();
  
  new QRCode(container, {
    text: loginToken,
    width: 280,
    height: 280,
    colorDark: '#000000',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });
}

function generateRandomToken() {
  return 'qr_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
}

window.regenerateQR = function() {
  generateLoginQR();
  if (typeof showToast === 'function') showToast('QR code regenerated', 'success');
};


function handleLoginSubmit(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    showToast("Please enter both email and password.", "error");
    return false;
  }

  const success = handleLogin(email, password);

  if (success) {
    if (typeof updateUserButton === 'function') updateUserButton();
    showToast("Login successful! Redirecting...", "success");
    setTimeout(() => navigateTo("home"), 800);
  } else {
    showToast("Invalid email or password.", "error");
  }

  return false;
}

function loadRegisterPage(container) {
  container.innerHTML = `
        <div class="container" style="padding-top:7.5rem; padding-bottom:3rem; display:flex; justify-content:center;">
            <div style="max-width:720px; width:100%;">
                <div class="glass-effect" style="padding:1.5rem; border-radius:12px;">
                    <h2 class="section-title">Create Account</h2>
                    <p style="color:var(--text-gray);">Join SparkHotstar to save watchlists and continue watching.</p>

                    <form onsubmit="return handleRegisterSubmit(event)" style="margin-top:1rem; display:grid; gap:0.75rem;">
                        <div>
                            <label class="input-label">Full Name</label>
                            <input type="text" id="registerName" class="input-field" placeholder="John Doe" required>
                        </div>
                        <div>
                            <label class="input-label">Email</label>
                            <input type="email" id="registerEmail" class="input-field" placeholder="your@email.com" required>
                        </div>
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.75rem;">
                            <div>
                                <label class="input-label">Password</label>
                                <input type="password" id="registerPassword" class="input-field" required>
                            </div>
                            <div>
                                <label class="input-label">Confirm</label>
                                <input type="password" id="registerConfirmPassword" class="input-field" required>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width:160px;">Create Account</button>
                        <p style="color:var(--text-gray); margin-top:0.5rem;">Already have an account? <a href="#" onclick="navigateTo('login'); return false;">Login</a></p>
                    </form>
                </div>
            </div>
        </div>
    `;
}
function handleRegisterSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();
  const confirmPassword = document
    .getElementById("registerConfirmPassword")
    .value.trim();

  if (!name || !email || !password || !confirmPassword) {
    showToast("Please fill all fields.", "error");
    return false;
  }

  if (password.length < 6) {
    showToast("Password must be at least 6 characters.", "error");
    return false;
  }

  if (password !== confirmPassword) {
    showToast("Passwords do not match.", "error");
    return false;
  }

  const success = handleRegister(name, email, password, confirmPassword);

  if (success) {
    showToast("Registration successful! Redirecting to login...", "success");
    setTimeout(() => navigateTo("login"), 1500);
  } else {
    showToast("Email already exists!", "error");
  }

  return false;
}

function loadSubscriptionPage(container) {
  const user = getUser();

  if (!user) {
    container.innerHTML = `
            <div class="container" style="padding-top: 8rem; min-height: 80vh; display: flex; align-items: center; justify-content: center;">
                <div style="text-align: center;">
                    <h2 style="font-size: 2rem; margin-bottom: 1rem;">Please Login</h2>
                    <p style="color: #b0b0b0; margin-bottom: 2rem;">You need to login to manage subscription</p>
                    <button class="btn btn-primary" onclick="navigateTo('login')">Go to Login</button>
                </div>
            </div>
        `;
    return;
  }

  container.innerHTML = `
        <div class="container" style="padding-top: 7.5rem; padding-bottom: 3rem;">
            <div style="margin-bottom: 2rem;">
                <button class="btn btn-secondary" onclick="navigateTo('myspace')" style="display:flex; align-items:center; gap:0.5rem;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    Back to MySpace
                </button>
            </div>

            <h1 class="gradient-text" style="font-size: 2.5rem; margin-bottom: 2rem;">Subscription Management</h1>

            <!-- Current Subscription Info -->
            <div class="glass-effect" style="padding: 2rem; border-radius: 1.5rem; margin-bottom: 2rem;">
                <h2 class="section-title">Current Plan</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem;">
                    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                        <span style="color: #b8bcc3; font-size: 0.9rem;">Active Subscription</span>
                        <strong style="font-size: 1.5rem; background: linear-gradient(90deg, #c000ff, #0078ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${user.subscription || 'Free Plan'}</strong>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                        <span style="color: #b8bcc3; font-size: 0.9rem;">Renewal Date</span>
                        <strong style="font-size: 1.5rem;">${user.renewal || 'N/A'}</strong>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                        <span style="color: #b8bcc3; font-size: 0.9rem;">Status</span>
                        <strong style="font-size: 1.5rem; color: #10b981;">Active</strong>
                    </div>
                </div>
            </div>

            <!-- Available Plans -->
            <div style="margin-bottom: 2rem;">
                <h2 class="section-title">Available Plans</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;">
                    <!-- Free Plan -->
                    <div class="glass-effect" style="padding: 1.5rem; border-radius: 1rem; position: relative; border: 1px solid rgba(255,255,255,0.1);">
                        <h3 style="margin: 0 0 1rem 0; font-size: 1.3rem;">Free Plan</h3>
                        <div style="margin-bottom: 1.5rem;">
                            <span style="font-size: 2rem; font-weight: bold;">$0</span>
                            <span style="color: #b8bcc3;">/month</span>
                        </div>
                        <ul style="list-style: none; margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem;">
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>720p Quality</li>
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>1 Device</li>
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>Ads Included</li>
                        </ul>
                        <button class="btn btn-secondary" style="width: 100%;">Currently Active</button>
                    </div>

                    <!-- Premium Plan -->
                    <div class="glass-effect" style="padding: 1.5rem; border-radius: 1rem; position: relative; border: 2px solid #c000ff; background: linear-gradient(135deg, rgba(192,0,255,0.08), rgba(0,120,255,0.08));">
                        <div style="position: absolute; top: -12px; right: 1rem; background: linear-gradient(90deg, #c000ff, #0078ff); padding: 0.25rem 0.75rem; border-radius: 50px; font-size: 0.75rem; font-weight: 600;">MOST POPULAR</div>
                        <h3 style="margin: 0 0 1rem 0; font-size: 1.3rem;">Premium</h3>
                        <div style="margin-bottom: 1.5rem;">
                            <span style="font-size: 2rem; font-weight: bold;">$9.99</span>
                            <span style="color: #b8bcc3;">/month</span>
                        </div>
                        <ul style="list-style: none; margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem;">
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>1080p Quality</li>
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>4 Devices</li>
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>Ad-Free</li>
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>Offline Download</li>
                        </ul>
                        <button class="btn btn-primary" style="width: 100%;" onclick="upgradePlan('Premium')">Upgrade Now</button>
                    </div>

                    <!-- Ultra Plan -->
                    <div class="glass-effect" style="padding: 1.5rem; border-radius: 1rem; position: relative; border: 1px solid rgba(255,255,255,0.1);">
                        <h3 style="margin: 0 0 1rem 0; font-size: 1.3rem;">Ultra</h3>
                        <div style="margin-bottom: 1.5rem;">
                            <span style="font-size: 2rem; font-weight: bold;">$15.99</span>
                            <span style="color: #b8bcc3;">/month</span>
                        </div>
                        <ul style="list-style: none; margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem;">
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>4K Quality</li>
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>6 Devices</li>
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>Ad-Free</li>
                            <li style="color: #b8bcc3;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-right:0.5rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>Priority Support</li>
                        </ul>
                        <button class="btn btn-secondary" style="width: 100%;" onclick="upgradePlan('Ultra')">Upgrade Now</button>
                    </div>
                </div>
            </div>

            <!-- Billing Information -->
            <div class="glass-effect" style="padding: 2rem; border-radius: 1.5rem; margin-bottom: 2rem;">
                <h2 class="section-title">Billing Information</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem;">
                    <div>
                        <label style="color: #b8bcc3; font-size: 0.9rem;">Payment Method</label>
                        <p style="margin: 0.5rem 0 0; font-weight: 500;">Visa ending in 4242</p>
                    </div>
                    <div>
                        <label style="color: #b8bcc3; font-size: 0.9rem;">Billing Email</label>
                        <p style="margin: 0.5rem 0 0; font-weight: 500;">${user.email}</p>
                    </div>
                    <div>
                        <label style="color: #b8bcc3; font-size: 0.9rem;">Last Billing Date</label>
                        <p style="margin: 0.5rem 0 0; font-weight: 500;">Nov 1, 2025</p>
                    </div>
                </div>
                <button class="btn btn-secondary" style="margin-top: 1.5rem;">Update Payment Method</button>
            </div>

            <!-- Actions -->
            <div class="glass-effect" style="padding: 2rem; border-radius: 1.5rem;">
                <h2 class="section-title">Account Actions</h2>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <button class="btn btn-secondary" onclick="cancelSubscription()">Cancel Subscription</button>
                    <button class="btn btn-secondary" onclick="downloadInvoices()">Download Invoices</button>
                    <button class="btn btn-secondary" onclick="contactSupport()">Contact Support</button>
                </div>
            </div>
        </div>
    `;
}

function upgradePlan(planName) {
  const user = getUser();
  if (user) {
    user.subscription = planName;
    user.renewal = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString();
    saveUser(user);
    showToast('Upgraded to ' + planName + ' plan!', 'success');
    navigateTo('subscription');
  }
}

function cancelSubscription() {
  if (confirm('Are you sure you want to cancel your subscription?')) {
    const user = getUser();
    if (user) {
      user.subscription = 'Free';
      user.renewal = 'N/A';
      saveUser(user);
      showToast('Subscription cancelled', 'success');
      navigateTo('subscription');
    }
  }
}

function downloadInvoices() {
  showToast('Invoices download feature coming soon', 'info');
}

function contactSupport() {
  showToast('Opening support chat...', 'info');
}

