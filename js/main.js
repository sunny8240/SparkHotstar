document.addEventListener("DOMContentLoaded", function () {
  showLoadingScreen();

  setTimeout(() => {
    hideLoadingScreen();
    initializeApp();
  }, 5000);
});



function convertMakeHorizontal() {
  const containers = document.querySelectorAll('.make-horizontal');
  containers.forEach(container => {
    
    if (container.classList.contains('horizontal-scroll')) return;

    
    container.classList.add('horizontal-scroll');

    
    Array.from(container.children).forEach(child => {
      try {
        const hint = (child.dataset && child.dataset.minWidth) ? child.dataset.minWidth : null;
        if (!child.style.minWidth) child.style.minWidth = hint || '12rem';
      } catch (e) {
        if (!child.style.minWidth) child.style.minWidth = '12rem';
      }
    });
  });
}


document.addEventListener('DOMContentLoaded', () => convertMakeHorizontal());

window.addEventListener('hashchange', () => setTimeout(convertMakeHorizontal, 60));


document.addEventListener('click', function (e) {
  const btn = e.target.closest && e.target.closest('.play-btn');
  if (!btn) return;
  const id = btn.getAttribute('data-id');
  if (!id) return;
  
  if (typeof openMovieModal === 'function') {
    openMovieModal(Number(id));
  } else if (typeof playMovie === 'function') {
    playMovie(Number(id));
  } else {
    showToast('Play action');
  }
});


document.addEventListener('keydown', function (e) {
  const active = document.activeElement;
  if (!active || !active.classList) return;
  if (!active.classList.contains('play-btn')) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    active.click();
  }
});

function showLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen");
  const progressFill = loadingScreen.querySelector(".progress-fill");
  const progressText = loadingScreen.querySelector(".progress-text");
  let progress = 0;
  let timeoutId;

  const incrementProgress = () => {
    
    if (progress < 30) {
      progress += Math.random() * 8 + 2;
    } else if (progress < 70) {
      progress += Math.random() * 4 + 1;
    } else if (progress < 95) {
      progress += Math.random() * 2 + 0.5;
    } else {
      progress += Math.random() * 1 + 0.1;
    }
    progress = Math.min(progress, 95);
    progressFill.style.width = progress + "%";
    progressText.textContent = Math.floor(progress) + "%";
    timeoutId = setTimeout(incrementProgress, 180);
  };
  incrementProgress();
  window.loadingProgressId = timeoutId;
}

function hideLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen");
  const app = document.getElementById("app");
  const progressFill = loadingScreen.querySelector(".progress-fill");
  const progressText = loadingScreen.querySelector(".progress-text");

  if (window.loadingProgressId) {
    clearTimeout(window.loadingProgressId);
  }
  
  progressFill.style.width = "100%";
  progressText.textContent = "100%";

  loadingScreen.classList.add("fade-out");
  setTimeout(() => {
    loadingScreen.style.display = "none";
    app.style.display = "block";
  }, 600);
}

function initializeApp() {
  navigateTo("home");
  initBackToTop();
  updateNotifications();
  updateUserButton();
  
  
  const user = getUser();
  if (!user) {
    setTimeout(() => {
      addNotification(
        'login',
        '?? Welcome to SparkHotstar!',
        'Please login to save your watchlist and continue watching your favorite shows.',
        '??'
      );
    }, 1500);
  }
}

function initBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.style.display = "flex";
    } else {
      backToTopBtn.style.display = "none";
    }
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

function updateUserButton() {
  const userBtnText = document.getElementById("userBtnText");
  const userAvatar = document.getElementById('userAvatar');
  const user = getUser();

  if (user && user.name) {
    
    userBtnText.textContent = user.name;
    if (userAvatar) {
      if (user.image) {
        userAvatar.style.backgroundImage = `url(${user.image})`;
        userAvatar.textContent = '';
      } else {
        userAvatar.style.backgroundImage = '';
        userAvatar.textContent = user.name.charAt(0).toUpperCase();
      }
    }
  } else {
    if (userBtnText) userBtnText.textContent = "Login";
    if (userAvatar) {
      userAvatar.style.backgroundImage = '';
      userAvatar.textContent = 'L';
    }
  }
}

function navigateToProfile() {
  const user = getUser();
  if (user && user.name) {
    navigateTo("myspace");
  } else {
    navigateTo("login");
  }
}

window.navigateToProfile = navigateToProfile;

document.addEventListener('DOMContentLoaded', () => {
  const userBtn = document.querySelector('.user-btn');
  if (userBtn) {
    
    userBtn.addEventListener('click', (e) => {
      e.preventDefault();
      try {
        navigateToProfile();
      } catch (err) {
        console.error('navigateToProfile error', err);
      }
    });
  }
});

document.addEventListener("click", function (event) {
  const notificationDropdown = document.getElementById("notificationDropdown");
  const notificationBtn = document.querySelector(".notification-btn");

  if (notificationDropdown && notificationDropdown.style.display === "block") {
    if (
      !notificationDropdown.contains(event.target) &&
      !notificationBtn.contains(event.target)
    ) {
      notificationDropdown.style.display = "none";
    }
  }
});

function createElement(tag, classes = [], attributes = {}) {
  const element = document.createElement(tag);
  if (classes.length) {
    element.className = classes.join(" ");
  }
  Object.keys(attributes).forEach((key) => {
    element.setAttribute(key, attributes[key]);
  });
  return element;
}

function timeAgo(date) {
  const seconds = Math.floor((new Date() - date) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + "y ago";

  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + "mo ago";

  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + "d ago";

  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + "h ago";

  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + "m ago";

  return Math.floor(seconds) + "s ago";
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function showToast(message, duration = 3000) {
  const toast = createElement("div", ["toast"]);
  toast.textContent = message;
  toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(to right, #c000ff, #0078ff);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 0 30px rgba(192, 0, 255, 0.5);
        z-index: 1000;
        animation: slideUp 0.3s ease-out;
    `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "fadeOut 0.3s ease-out";
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

console.log(
  "%c🎬 Welcome to SparkHotstar!",
  "color: #c000ff; font-size: 24px; font-weight: bold;"
);
console.log(
  "%cUnlimited Entertainment, Anytime, Anywhere",
  "color: #0078ff; font-size: 14px;"
);

