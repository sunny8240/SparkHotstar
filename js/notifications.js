let notificationStore = [];

function initNotificationSystem() {
  loadNotificationsFromStorage();
  if (notificationStore.length === 0) {
    generateDefaultNotifications();
  }
  updateNotificationBadge();
}

function generateDefaultNotifications() {
  const user = getUser();
  const userName = user ? user.name : "Guest";

  notificationStore = [
    {
      id: 1,
      type: "welcome",
      title: "Welcome Back!",
      message: `Welcome back, ${userName}! Check out new releases today.`,
      icon: "??",
      timestamp: new Date(Date.now() - 2 * 60 * 1000),
      read: false,
    },
    {
      id: 2,
      type: "update",
      title: "New Episode",
      message: `Your favorite show has a new episode available.`,
      icon: "??",
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      read: false,
    },
    {
      id: 3,
      type: "recommendation",
      title: "For You",
      message: "Check out these trending movies picked just for you.",
      icon: "??",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      read: false,
    },
    {
      id: 4,
      type: "live",
      title: "Live Event",
      message: "Cricket match starting in 1 hour. Set a reminder?",
      icon: "??",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      read: true,
    },
    {
      id: 5,
      type: "watchlist",
      title: "In Your Watchlist",
      message: "A movie from your watchlist is now available.",
      icon: "?",
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      read: true,
    },
  ];
  saveNotificationsToStorage();
}

function saveNotificationsToStorage() {
  localStorage.setItem(
    "spark_notifications",
    JSON.stringify(notificationStore)
  );
}

function loadNotificationsFromStorage() {
  const stored = localStorage.getItem("spark_notifications");
  if (stored) {
    notificationStore = JSON.parse(stored);
    notificationStore.forEach((n) => {
      n.timestamp = new Date(n.timestamp);
    });
  }
}

function addNotification(type, title, message, icon = "??") {
  const newNotification = {
    id: Date.now(),
    type: type,
    title: title,
    message: message,
    icon: icon,
    timestamp: new Date(),
    read: false,
  };

  notificationStore.unshift(newNotification);

  if (notificationStore.length > 20) {
    notificationStore.pop();
  }

  saveNotificationsToStorage();
  updateNotificationBadge();
  showNotificationToast(title, message, icon);
  updateNotificationsDisplay();
}

function showNotificationToast(title, message, icon) {
  const toast = document.createElement("div");
  toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, rgba(20, 20, 35, 0.95), rgba(30, 20, 50, 0.95));
        border: 2px solid rgba(192, 0, 255, 0.4);
        border-radius: 16px;
        padding: 20px;
        z-index: 1000;
        max-width: 380px;
        min-width: 300px;
        animation: notificationSlideIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        backdrop-filter: blur(15px);
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);
    `;

  toast.innerHTML = `
        <div style="display: flex; gap: 16px; align-items: flex-start;">
            <span style="font-size: 32px; min-width: 40px; text-align: center;">${icon}</span>
            <div style="flex: 1;">
                <p style="margin: 0; font-weight: 700; color: #ffffff; font-size: 1rem; letter-spacing: 0.3px;">${title}</p>
                <p style="margin: 6px 0 0 0; color: #b0b0b0; font-size: 0.9rem; line-height: 1.4;">${message}</p>
            </div>
            <button onclick="this.parentElement.parentElement.style.animation='notificationSlideOut 0.4s ease-in'; setTimeout(() => this.parentElement.parentElement.remove(), 400)" style="background: none; border: none; color: #b0b0b0; cursor: pointer; padding: 0; display: flex; align-items: center; transition: color 0.2s;" onmouseover="this.style.color='#c000ff'" onmouseout="this.style.color='#b0b0b0'">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "notificationSlideOut 0.4s ease-in";
    setTimeout(() => toast.remove(), 400);
  }, 5000);
}

function toggleNotifications() {
  const dropdown = document.getElementById("notificationDropdown");
  if (!dropdown) return;

  const isHidden =
    dropdown.style.display === "none" || dropdown.style.display === "";

  if (isHidden) {
    dropdown.style.display = "block";
    updateNotificationsDisplay();
  } else {
    dropdown.style.display = "none";
  }
}

function updateNotificationBadge() {
  const badge = document.querySelector(".notification-badge");
  const unreadCount = notificationStore.filter((n) => !n.read).length;

  if (badge) {
    if (unreadCount > 0) {
      badge.style.display = "flex";
      badge.textContent = unreadCount > 9 ? "9+" : unreadCount;
    } else {
      badge.style.display = "none";
    }
  }
}

function updateNotificationsDisplay() {
  const list = document.getElementById("notificationList");
  if (!list) return;

  if (notificationStore.length === 0) {
    list.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #b0b0b0;">
                <p style="font-size: 0.9rem;">No notifications yet</p>
                <p style="font-size: 0.8rem; margin-top: 8px;">Check back later for updates</p>
            </div>
        `;
    return;
  }

  list.innerHTML = "";

  notificationStore.forEach((notification) => {
    const item = document.createElement("div");
    item.className = `notification-item ${!notification.read ? "unread" : ""}`;
    item.style.cursor = "pointer";
    item.onclick = (e) => {
      e.stopPropagation();
      markNotificationAsRead(notification.id);
    };

    const timeAgoStr = getTimeAgo(notification.timestamp);

    item.innerHTML = `
            <div class="notification-content">
                <span style="font-size: 20px; margin-right: 12px;">${
                  notification.icon
                }</span>
                <div class="notification-text" style="flex: 1;">
                    <p class="notification-message" style="margin: 0 0 4px 0; font-weight: 500;">${
                      notification.title
                    }</p>
                    <p class="notification-message" style="margin: 0; font-size: 0.9rem; color: #b0b0b0;">${
                      notification.message
                    }</p>
                    <p class="notification-time" style="margin: 4px 0 0 0; font-size: 0.8rem;">${timeAgoStr}</p>
                </div>
                ${
                  !notification.read
                    ? '<div class="notification-dot"></div>'
                    : ""
                }
            </div>
        `;

    list.appendChild(item);
  });
}

function markNotificationAsRead(id) {
  const notification = notificationStore.find((n) => n.id === id);
  if (notification) {
    notification.read = true;
    saveNotificationsToStorage();
    updateNotificationBadge();
    updateNotificationsDisplay();
  }
}

function markAllNotificationsAsRead() {
  notificationStore.forEach((n) => (n.read = true));
  saveNotificationsToStorage();
  updateNotificationBadge();
  updateNotificationsDisplay();
  showToast("All notifications marked as read");
}

function clearAllNotifications() {
  if (confirm("Clear all notifications?")) {
    notificationStore = [];
    saveNotificationsToStorage();
    updateNotificationBadge();
    updateNotificationsDisplay();
    showToast("Notifications cleared");
  }
}

function getTimeAgo(date) {
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return Math.floor(seconds / 60) + "m ago";
  if (seconds < 86400) return Math.floor(seconds / 3600) + "h ago";
  if (seconds < 604800) return Math.floor(seconds / 86400) + "d ago";

  return date.toLocaleDateString();
}

document.addEventListener("DOMContentLoaded", function () {
  initNotificationSystem();

  const dropdown = document.getElementById("notificationDropdown");
  if (dropdown) {
    document.addEventListener("click", function (event) {
      const notificationBtn = document.querySelector(".notification-btn");
      if (
        !dropdown.contains(event.target) &&
        !notificationBtn.contains(event.target)
      ) {
        dropdown.style.display = "none";
      }
    });
  }

  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
});
