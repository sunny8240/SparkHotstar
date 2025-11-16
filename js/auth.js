function getUser() {
  const userJson = localStorage.getItem("SparkHotstar_user");
  return userJson ? JSON.parse(userJson) : null;
}

function saveUser(user) {
  localStorage.setItem("SparkHotstar_user", JSON.stringify(user));
  updateUserButton();
}

function logout() {
  localStorage.removeItem("SparkHotstar_user");
  updateUserButton();
  navigateTo("home");
  showToast("Logged out successfully");
}

function isLoggedIn() {
  return getUser() !== null;
}

function handleLogin(email, password) {
  if (!email || !password) {
    showToast("Please fill in all fields");
    return false;
  }

  const name = email.split("@")[0];
  const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
  const user = {
    name: capitalizedName,
    email: email,
    image: null,
    subscription: "Premium",
    watchTime: "127 hours",
  };

  saveUser(user);
  showToast("Welcome back, " + capitalizedName + "!");
  return true;
}

function handleRegister(name, email, password, confirmPassword) {
  if (!name || !email || !password || !confirmPassword) {
    showToast("Please fill in all fields");
    return false;
  }

  if (password !== confirmPassword) {
    showToast("Passwords do not match");
    return false;
  }

  const user = {
    name: name,
    email: email,
    image: null,
    subscription: "Premium",
    watchTime: "0 hours",
  };

  saveUser(user);
  return true;
}


function qrLogin(email) {
  if (!email || typeof email !== 'string') return false;
  const name = String(email).split('@')[0] || 'User';
  const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
  const user = {
    name: capitalizedName,
    email: email,
    image: null,
    subscription: 'Premium',
    watchTime: '0 hours',
  };
  saveUser(user);
  return true;
}

function getWatchHistory() {
  const history = localStorage.getItem("jiohotstar_history");
  return history ? JSON.parse(history) : [];
}

function addToHistory(item) {
  let history = getWatchHistory();
  history = history.filter((h) => h.id !== item.id);
  history.unshift(item);
  history = history.slice(0, 20);

  localStorage.setItem("jiohotstar_history", JSON.stringify(history));
}

function getWatchlist() {
  const watchlist = localStorage.getItem("jiohotstar_watchlist");
  return watchlist ? JSON.parse(watchlist) : [];
}

function addToWatchlist(item) {
  let watchlist = getWatchlist();
  const exists = watchlist.some((w) => w.id === item.id);
  if (exists) {
    showToast("Already in watchlist");
    return;
  }

  watchlist.unshift(item);
  localStorage.setItem("jiohotstar_watchlist", JSON.stringify(watchlist));
  showToast("Added to watchlist");
}

function removeFromWatchlist(id) {
  let watchlist = getWatchlist();
  watchlist = watchlist.filter((w) => w.id !== id);
  localStorage.setItem("jiohotstar_watchlist", JSON.stringify(watchlist));
  showToast("Removed from watchlist");
}

function toggleWatchlist(item) {
  const watchlist = getWatchlist();
  const exists = watchlist.some((w) => w.id === item.id);
  if (exists) {
    removeFromWatchlist(item.id);
  } else {
    addToWatchlist(item);
  }
}

function isInWatchlist(id) {
  const watchlist = getWatchlist();
  return watchlist.some((w) => w.id === id);
}


function getWatchTime() {
  try {
    const user = getUser();
    if (user && user.watchTime) {
      
      const m = String(user.watchTime).match(/(\d+(?:\.\d+)?)/);
      if (m) return Number(m[1]);
    }

    const stored = localStorage.getItem('sparkhotstar_watch_time_hours');
    if (stored) return Number(stored) || 0;

    const history = getWatchHistory();
    if (history && history.length) {
      
      const totalMinutes = history.reduce((sum, it) => sum + (it.durationMinutes || 0), 0);
      if (totalMinutes > 0) return Math.round(totalMinutes / 60);
    }
  } catch (e) {
    console.warn('getWatchTime error', e);
  }
  return 0;
}

function clearWatchHistory() {
  if (confirm('Are you sure you want to clear your entire watch history? This cannot be undone.')) {
    localStorage.removeItem('jiohotstar_history');
    showToast('Watch history cleared successfully', 'success');
    if (typeof navigateTo === 'function') {
      setTimeout(() => navigateTo('myspace'), 500);
    }
  }
}

