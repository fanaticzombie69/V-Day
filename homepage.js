// ===============================
// QUICK NAVIGATION - SCROLL & MENU TOGGLE
// ===============================

const quickNav = document.querySelector('.quick-nav');
const menuToggle = document.querySelector('.menu-toggle');
let lastScrollTop = 0;

// Handle scroll to show/hide menu
window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 10) {
    quickNav.classList.add('scrolled');
  } else {
    quickNav.classList.remove('scrolled');
    quickNav.classList.remove('menu-open');
  }
  
  lastScrollTop = scrollTop;
});

// Toggle menu when icon is clicked
if (menuToggle) {
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    quickNav.classList.toggle('menu-open');
  });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (quickNav.classList.contains('menu-open') && 
      !quickNav.contains(e.target)) {
    quickNav.classList.remove('menu-open');
  }
});

// Close menu when clicking a link
document.querySelectorAll('.quick-link').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    // ✅ Allow normal navigation for external pages
    if (!href.startsWith('#')) {
      return;
    }

    // ✅ Only prevent default for in-page scrolling
    e.preventDefault();
    quickNav.classList.remove('menu-open');

    const targetSection = document.querySelector(href);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 20,
        behavior: 'smooth'
      });
    }
  });
});


// FLOATING TEXT ANIMATION
const floatingTexts = [
  "Most Beautiful ✨",
  "Hottie 🔥",
  "Best gf ever 💕",
  "My Everything 💖",
  "Absolutely Perfect 🌟",
  "So Precious 💎",
  "My Kween 👑",
  "Forever Mine 💗",
  "Sweetest Soul 🌸",
  "My Fattu 🥰",
  "Babygirlll 💝",
  "Cutiepiee 🎀",
  "Kuchipoo 😘",
  "Arshu 👼",
  "Sunshineee ☀️",
  "My World 🌍",
  "Gorgeous 😍",
  "My Love 💞",
  "Beautiful 🦋",
  "My Whole Heart 💓",
  "Perfect Girl 💫",
  "My Princess 👸",
  "Adorable 🌺",
  "My Happiness 😊",
  "Jaanu  ❤️",
  "Pyaarii 🌷",
  "My Soulmate 💑",
  "Mera Baccha 🦋"
];

let currentTextIndex = 0;
let currentDirectionIndex = 0;


function createFloatingText() {
  const container = document.querySelector('.floating-texts');
  const nameElement = document.querySelector('.name-with-floaters');
  
  if (!container || !nameElement) return;

  const text = document.createElement('div');
  text.className = 'floating-text';
  
  text.textContent = floatingTexts[currentTextIndex];
  currentTextIndex = (currentTextIndex + 1) % floatingTexts.length;
  
  const directions = [
    { min: -80, max: -10 },
    { min: 10, max: 80 },
    { min: 80, max: 100 },
    { min: 100, max: 170 },
    { min: -170, max: -100 },
    { min: -100, max: -80 }
  ];
    
  const direction = directions[currentDirectionIndex];
  currentDirectionIndex = (currentDirectionIndex + 1) % directions.length;

  const angleInDegrees = (direction.min + direction.max) / 2;
  const angle = angleInDegrees * (Math.PI / 180);
  
  const startDistance = 75;
  const startX = Math.cos(angle) * startDistance;
  const startY = Math.sin(angle) * startDistance;
  
  const endDistance = 180 + Math.random() * 60;
  const endX = Math.cos(angle) * endDistance;
  const endY = Math.sin(angle) * endDistance;
  
  text.style.left = '50%';
  text.style.top = '50%';
  text.style.transform = `translate(calc(-50% + ${startX}px), calc(-50% + ${startY}px)) scale(0.8)`;
  text.style.opacity = '0';
  
  container.appendChild(text);
  
  setTimeout(() => {
    text.style.opacity = '1';
    text.style.transform = `translate(calc(-50% + ${startX}px), calc(-50% + ${startY}px)) scale(1)`;
  }, 50);
  
  setTimeout(() => {
    text.style.transform = `translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) scale(0.9)`;
  }, 100);
  
  setTimeout(() => {
    text.style.opacity = '0';
  }, 1000);
  
  setTimeout(() => {
    if (container.contains(text)) {
      container.removeChild(text);
    }
  }, 3500);
}

function startFloatingTexts() {
  createFloatingText();
  const nextDelay = 600;
  setTimeout(startFloatingTexts, nextDelay);
}

setTimeout(() => {
  for (let i = 0; i < 3; i++) {
    setTimeout(createFloatingText, i * 500);
  }
  setTimeout(startFloatingTexts, 2000);
}, 500);

// COUNTDOWN LOGIC
function getNext27th() {
  const now = new Date();
  let year = now.getFullYear();
  let month = now.getMonth();
  if (now.getDate() >= 27) { month++; if (month > 11) { month = 0; year++; } }
  return new Date(year, month, 27, 0, 0, 0);
}

function updateCountdown() {
  const countdownEl = document.getElementById("countdown");
  const specialMessage = document.getElementById("special-message");
  const now = new Date();
  const target = getNext27th();
  const diff = target - now;

  if (now.getDate() === 27) {
    countdownEl.innerHTML = "It's today ❤️";
    specialMessage.style.display = "block";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownEl.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// RELATIONSHIP STATS CALCULATION
function updateRelationshipStats() {
  const startDate = new Date(2017, 9, 27); // October 27, 2017 (month is 0-indexed)
  const now = new Date();
  
  // Calculate days
  const timeDiff = now - startDate;
  const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  
  // Calculate months
  let months = (now.getFullYear() - startDate.getFullYear()) * 12;
  months += now.getMonth() - startDate.getMonth();
  if (now.getDate() < startDate.getDate()) {
    months--;
  }
  
  // Calculate years (whole number - floor value)
  const years = Math.floor(timeDiff / (1000 * 60 * 60 * 24 * 365.25));
  
  // Update the DOM with animation
  const daysEl = document.getElementById('days-together');
  const monthsEl = document.getElementById('months-together');
  const yearsEl = document.getElementById('years-together');
  
  if (daysEl && daysEl.textContent !== days.toLocaleString()) {
    daysEl.style.transform = 'scale(1.1)';
    setTimeout(() => {
      daysEl.textContent = days.toLocaleString();
      daysEl.style.transform = 'scale(1)';
    }, 150);
  }
  
  if (monthsEl && monthsEl.textContent !== months.toLocaleString()) {
    monthsEl.style.transform = 'scale(1.1)';
    setTimeout(() => {
      monthsEl.textContent = months.toLocaleString();
      monthsEl.style.transform = 'scale(1)';
    }, 150);
  }
  
  if (yearsEl && yearsEl.textContent !== years.toString()) {
    yearsEl.style.transform = 'scale(1.1)';
    setTimeout(() => {
      yearsEl.textContent = years;
      yearsEl.style.transform = 'scale(1)';
    }, 150);
  }
}

// Update stats immediately on load
updateRelationshipStats();

// Update every minute for real-time accuracy
setInterval(updateRelationshipStats, 1000 * 60); // Update every minute

// Also update at midnight to ensure day counter updates
const now = new Date();
const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
const timeUntilMidnight = tomorrow - now;
setTimeout(() => {
  updateRelationshipStats();
  // Then update daily at midnight
  setInterval(updateRelationshipStats, 1000 * 60 * 60 * 24);
}, timeUntilMidnight);

// CALENDAR LOGIC
let currentCalendarMonth = new Date().getMonth();
let currentCalendarYear = new Date().getFullYear();
let selectedYear = null;

const yearSelection = document.getElementById("year-selection");
const monthSelection = document.getElementById("month-selection");
const calendarView = document.getElementById("calendar-view");
const calendarTitle = document.getElementById("calendar-month-year");
const prevBtnn = document.getElementById("prevMonth");
const nextBtnn = document.getElementById("nextMonth");

function showYearSelection() {
  yearSelection.classList.remove("hidden");
  monthSelection.classList.add("hidden");
  calendarView.classList.add("hidden");
  prevBtnn.style.visibility = "hidden";
  nextBtnn.style.visibility = "hidden";
  
  const yearsGrid = document.getElementById("years-grid");
  yearsGrid.innerHTML = "";
  
  const currentYear = new Date().getFullYear();
  const startYear = 2017; // Our relationship started in 2017
  const endYear = currentYear + 74;
  
  for (let year = startYear; year <= endYear; year++) {
    const yearItem = document.createElement("div");
    yearItem.className = "year-item";
    yearItem.textContent = year;
    
    if (year === currentYear) {
      yearItem.classList.add("current-year");
    }
    
    yearItem.addEventListener("click", () => {
      selectedYear = year;
      showMonthSelection(year);
    });
    
    yearsGrid.appendChild(yearItem);
  }
}

function showMonthSelection(year) {
  yearSelection.classList.add("hidden");
  monthSelection.classList.remove("hidden");
  calendarView.classList.add("hidden");
  
  const monthsGrid = document.getElementById("months-grid");
  monthsGrid.innerHTML = "";
  
  const monthNames = ["January", "February", "March", "April", "May", "June",
                      "July", "August", "September", "October", "November", "December"];
  
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  monthNames.forEach((monthName, index) => {
    const monthItem = document.createElement("div");
    monthItem.className = "month-item";
    monthItem.textContent = monthName;
    
    if (index === currentMonth && year === currentYear) {
      monthItem.classList.add("current-month");
    }
    
    monthItem.addEventListener("click", () => {
      currentCalendarMonth = index;
      currentCalendarYear = year;
      showCalendarView();
      generateCalendar(currentCalendarMonth, currentCalendarYear);
    });
    
    monthsGrid.appendChild(monthItem);
  });
}

function showCalendarView() {
  yearSelection.classList.add("hidden");
  monthSelection.classList.add("hidden");
  calendarView.classList.remove("hidden");
  prevBtnn.style.visibility = "visible";
  nextBtnn.style.visibility = "visible";
}

function generateCalendar(month = currentCalendarMonth, year = currentCalendarYear) {
  const now = new Date();
  const currentDay = now.getDate();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  const monthNames = ["January", "February", "March", "April", "May", "June",
                      "July", "August", "September", "October", "November", "December"];
  calendarTitle.textContent = `${monthNames[month]} ${year}`;
  
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  
  const calendarDays = document.getElementById("calendar-days");
  calendarDays.innerHTML = "";
  
  for (let i = firstDay - 1; i >= 0; i--) {
    const prevDay = document.createElement("div");
    prevDay.className = "calendar-day prev-month";
    prevDay.textContent = daysInPrevMonth - i;
    calendarDays.appendChild(prevDay);
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement("div");
    dayElement.className = "calendar-day";
    dayElement.textContent = day;
    
    // Check if this date is before our relationship start date (Oct 27, 2017)
    const thisDate = new Date(year, month, day);
    const relationshipStart = new Date(2017, 9, 27); // Oct 27, 2017
    
    if (thisDate < relationshipStart) {
      dayElement.classList.add("disabled");
      dayElement.style.opacity = '0.3';
      dayElement.style.cursor = 'not-allowed';
      dayElement.title = 'Before our relationship started ❤️';
    }
    
    if (day === currentDay && month === currentMonth && year === currentYear) {
      dayElement.classList.add("today");
    }
    
    if (day === 27) {
      dayElement.classList.add("special-day");
    }
    if (day === 27 && month === 9 && year === 2017) {
      dayElement.classList.add("golden-day");
      dayElement.title = 'The day our journey began 💖';
    }
    
    calendarDays.appendChild(dayElement);
  }
  
  const totalCells = calendarDays.children.length;
  const cellsNeeded = 42 - totalCells;
  
  for (let day = 1; day <= cellsNeeded; day++) {
    const nextDay = document.createElement("div");
    nextDay.className = "calendar-day next-month";
    nextDay.textContent = day;
    calendarDays.appendChild(nextDay);
  }
}

calendarTitle.addEventListener("click", () => {
  showYearSelection();
});

document.getElementById("prevMonth").addEventListener("click", () => {
  currentCalendarMonth--;
  if (currentCalendarMonth < 0) {
    currentCalendarMonth = 11;
    currentCalendarYear--;
  }
  
  // Don't allow going before October 2017 (our relationship start)
  if (currentCalendarYear < 2017 || (currentCalendarYear === 2017 && currentCalendarMonth < 9)) {
    currentCalendarMonth = 9; // October
    currentCalendarYear = 2017;
  }
  
  generateCalendar(currentCalendarMonth, currentCalendarYear);
});

document.getElementById("nextMonth").addEventListener("click", () => {
  currentCalendarMonth++;
  if (currentCalendarMonth > 11) {
    currentCalendarMonth = 0;
    currentCalendarYear++;
  }
  generateCalendar(currentCalendarMonth, currentCalendarYear);
});

generateCalendar();

// SECRET MESSAGE TOGGLE
const secretBtn = document.getElementById("secret-btn");
const secretMsg = document.getElementById("secret-message");
const questionContent = document.getElementById("question-content");
const responseMessage = document.getElementById("response-message");
const secretSection = document.querySelector(".secret-section");
const PASSWORD = "momos"; 
let autoLockTimer = null;

function lockMessage() {
  if (autoLockTimer) {
    clearTimeout(autoLockTimer);
    autoLockTimer = null;
  }
  
  secretMsg.style.display = "none";
  secretBtn.innerText = "Unlock Secret Message 🔒";
  secretBtn.style.color = "#e75480";
  secretBtn.style.background = "rgba(255,255,255,0.3)";
  secretBtn.style.boxShadow = "0 8px 20px rgba(231,84,128,0.3)";
  secretSection.classList.remove("expanded");
  
  const buttonContainer = document.getElementById("button-container");
  buttonContainer.classList.remove("centered");
  document.getElementById("letter-btn").style.display = "block";
  
  questionContent.style.display = "block";
  responseMessage.style.display = "none";
  responseMessage.innerHTML = "";
  responseMessage.classList.remove("celebrate-text");
  
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  yesBtn.style.display = "inline-block";
  noBtn.style.display = "inline-block";
  noBtn.style.transform = "translate(0, 0)";
  yesBtn.style.transform = "scale(1)";
  yesBtn.style.animation = "none";
}

function unlockMessage() {
  secretMsg.style.display = "block";
  secretBtn.innerText = "Lock Secret Message 🔓";
  secretSection.classList.add("expanded");
  
  const buttonContainer = document.getElementById("button-container");
  buttonContainer.classList.add("centered");
  document.getElementById("letter-btn").style.display = "none";
  
  if (autoLockTimer) {
    clearTimeout(autoLockTimer);
  }
  autoLockTimer = setTimeout(() => {
    lockMessage();
  }, 60000);
}

secretBtn.addEventListener("click", () => {
  if (secretMsg.style.display === "block") {
    lockMessage();
  } else {
    const userInput = prompt("Enter the secret password 🔐 (Hint: Our fav food ❤️)");
    if (userInput === PASSWORD) {
      unlockMessage();
    } else {
      alert("Wrong password! Try again ❤️");
    }
  }
});

document.getElementById("letter-btn").addEventListener("click", () => {
  window.location.href = "letter.html";
});

// YES/NO BUTTON LOGIC
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

function createConfetti() {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe', '#fd79a8', '#fdcb6e', '#ff9ff3', '#feca57'];
  const confettiCount = 120;
  
  for (let i = 0; i < confettiCount; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.style.position = 'fixed';
      confetti.style.width = Math.random() * 12 + 8 + 'px';
      confetti.style.height = Math.random() * 12 + 8 + 'px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      confetti.style.zIndex = '10000';
      confetti.style.pointerEvents = 'none';
      confetti.style.willChange = 'transform, opacity';
      
      const startX = Math.random() * window.innerWidth;
      const startY = -30;
      
      confetti.style.left = startX + 'px';
      confetti.style.top = startY + 'px';
      
      document.body.appendChild(confetti);
      
      const duration = Math.random() * 2 + 3;
      const endX = startX + (Math.random() - 0.5) * 300;
      const endY = window.innerHeight + 50;
      const rotations = Math.random() * 4 + 2;
      
      confetti.animate([
        { 
          left: startX + 'px', 
          top: startY + 'px',
          transform: 'rotate(0deg) scale(1)',
          opacity: 1
        },
        { 
          left: endX + 'px', 
          top: endY + 'px',
          transform: `rotate(${rotations * 360}deg) scale(1)`,
          opacity: 0.3
        }
      ], {
        duration: duration * 1000,
        easing: 'ease-out',
        fill: 'forwards'
      });
      
      setTimeout(() => {
        if (document.body.contains(confetti)) {
          document.body.removeChild(confetti);
        }
      }, duration * 1000);
    }, i * 15);
  }
}

function createFloatingHearts() {
  const heartCount = 15;
  
  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.innerHTML = '❤️';
      heart.style.position = 'fixed';
      heart.style.fontSize = Math.random() * 25 + 20 + 'px';
      heart.style.left = Math.random() * window.innerWidth + 'px';
      heart.style.top = window.innerHeight + 30 + 'px';
      heart.style.zIndex = '10000';
      heart.style.pointerEvents = 'none';
      heart.style.willChange = 'transform, opacity';
      
      document.body.appendChild(heart);
      
      const duration = Math.random() * 2 + 3.5;
      const endX = parseFloat(heart.style.left) + (Math.random() - 0.5) * 150;
      
      heart.animate([
        { 
          left: heart.style.left, 
          top: (window.innerHeight + 30) + 'px',
          transform: 'scale(0.8)',
          opacity: 1
        },
        { 
          left: endX + 'px', 
          top: '-80px',
          transform: 'scale(1.1)',
          opacity: 0 
        }
      ], {
        duration: duration * 1000,
        easing: 'ease-in',
        fill: 'forwards'
      });
      
      setTimeout(() => {
        if (document.body.contains(heart)) {
          document.body.removeChild(heart);
        }
      }, duration * 1000);
    }, i * 100);
  }
}

function createSparkles() {
  const sparkleCount = 25;
  
  for (let i = 0; i < sparkleCount; i++) {
    setTimeout(() => {
      const sparkle = document.createElement('div');
      sparkle.innerHTML = '✨';
      sparkle.style.position = 'fixed';
      sparkle.style.fontSize = Math.random() * 20 + 15 + 'px';
      sparkle.style.left = Math.random() * window.innerWidth + 'px';
      sparkle.style.top = Math.random() * window.innerHeight + 'px';
      sparkle.style.zIndex = '10001';
      sparkle.style.pointerEvents = 'none';
      sparkle.style.willChange = 'transform, opacity';
      
      document.body.appendChild(sparkle);
      
      sparkle.animate([
        { 
          transform: 'scale(0)',
          opacity: 0
        },
        { 
          transform: 'scale(1.3)',
          opacity: 1,
          offset: 0.5
        },
        { 
          transform: 'scale(0)',
          opacity: 0
        }
      ], {
        duration: 1200,
        easing: 'ease-in-out',
        fill: 'forwards'
      });
      
      setTimeout(() => {
        if (document.body.contains(sparkle)) {
          document.body.removeChild(sparkle);
        }
      }, 1200);
    }, i * 50);
  }
}

function createFlash() {
  const flash = document.createElement('div');
  flash.style.position = 'fixed';
  flash.style.top = '0';
  flash.style.left = '0';
  flash.style.width = '100%';
  flash.style.height = '100%';
  flash.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
  flash.style.zIndex = '9999';
  flash.style.pointerEvents = 'none';
  
  document.body.appendChild(flash);
  
  flash.animate([
    { opacity: 0 },
    { opacity: 1, offset: 0.2 },
    { opacity: 0 }
  ], {
    duration: 400,
    easing: 'ease-out',
    fill: 'forwards'
  });
  
  setTimeout(() => {
    if (document.body.contains(flash)) {
      document.body.removeChild(flash);
    }
  }, 400);
}

yesBtn.addEventListener("click", () => {
  questionContent.style.display = "none";
  
  responseMessage.style.display = "block";
  responseMessage.innerHTML = `
    How dare you tried NO!! You know the answer is YES, always and forever! 💖🥰
    <br><br>
    <p style="font-size: 1.6rem; margin-top: 20px; color: #e75480;">
      FUTURE UNLOCKED!! ✨
    </p>
    <button id="future-btn" style="
      margin-top: 25px;
      padding: 15px 40px;
      background: linear-gradient(135deg, #e75480, #ff6b9d);
      color: white;
      border: none;
      border-radius: 30px;
      font-size: 1.2rem;
      font-weight: bold;
      cursor: pointer;
      box-shadow: 0 6px 20px rgba(231, 84, 128, 0.4);
      transition: all 0.3s ease;
    " onmouseover="this.style.transform='scale(1.1)'; this.style.boxShadow='0 8px 25px rgba(231, 84, 128, 0.6)';" 
       onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 6px 20px rgba(231, 84, 128, 0.4)';">
      Have a look at our future together 👀
    </button>
  `;
  responseMessage.classList.add("celebrate-text");
  
  setTimeout(() => {
    document.getElementById("future-btn").addEventListener("click", () => {
      window.location.href = "future.html";
    });
  }, 100);
  
  createFlash();
  createSparkles();
  
  createConfetti();
  setTimeout(() => createConfetti(), 500);
  setTimeout(() => createConfetti(), 1000);
  setTimeout(() => createConfetti(), 1500);
  
  setTimeout(() => createFloatingHearts(), 300);
  setTimeout(() => createFloatingHearts(), 1200);
  
  setTimeout(() => createSparkles(), 1000);
});

noBtn.addEventListener("mouseenter", () => {
  const container = document.querySelector('.secret-section');
  const containerRect = container.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  
  const maxX = containerRect.width - btnRect.width - 100;
  const maxY = containerRect.height - btnRect.height - 100;
  
  const randomX = Math.random() * maxX - maxX/2;
  const randomY = Math.random() * maxY - maxY/2;
  
  noBtn.style.position = 'relative';
  noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
  noBtn.style.transition = 'transform 0.3s ease';
  
  yesBtn.style.transform = 'scale(1.15)';
  yesBtn.style.transition = 'transform 0.3s ease';
});

noBtn.addEventListener("click", () => {
  yesBtn.style.animation = 'pulse 0.5s infinite';
});

// MUSIC PLAYLIST FUNCTIONALITY
const musicBtn = document.getElementById('music-btn');
const musicPlaylist = document.getElementById('music-playlist');
const audioPlayer = document.getElementById('audio-player');
let currentlyPlayingBtn = null;

if (musicBtn) {
  musicBtn.addEventListener('click', () => {
    musicPlaylist.classList.toggle('hidden');
    
    if (musicPlaylist.classList.contains('hidden')) {
      musicBtn.textContent = 'Songs That Remind Me of You 🎵';
    } else {
      musicBtn.textContent = 'Hide Playlist ✨';
    }
  });
}

document.querySelectorAll('.play-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const songPath = this.getAttribute('data-song');
    const songItem = this.closest('.song-item');
    
    if (currentlyPlayingBtn === this) {
      if (audioPlayer.paused) {
        audioPlayer.play();
        this.textContent = '⏸';
        songItem.classList.add('playing');
      } else {
        audioPlayer.pause();
        this.textContent = '▶';
        songItem.classList.remove('playing');
      }
    } else {
      if (currentlyPlayingBtn) {
        currentlyPlayingBtn.textContent = '▶';
        currentlyPlayingBtn.closest('.song-item').classList.remove('playing');
      }
      
      audioPlayer.src = songPath;
      audioPlayer.play();
      this.textContent = '⏸';
      songItem.classList.add('playing');
      currentlyPlayingBtn = this;
    }
  });
});

if (audioPlayer) {
  audioPlayer.addEventListener('ended', () => {
    if (currentlyPlayingBtn) {
      currentlyPlayingBtn.textContent = '▶';
      currentlyPlayingBtn.closest('.song-item').classList.remove('playing');
      currentlyPlayingBtn = null;
    }
  });
}

// SECRET MESSAGE AUDIO PLAYER FUNCTIONALITY
const secretMessageBtn = document.getElementById('secret-message-btn');
const secretAudioContainer = document.getElementById('secret-audio-container');
const secretAudioPlayer = document.getElementById('secret-audio-player');

if (secretMessageBtn) {
  secretMessageBtn.addEventListener('click', () => {
    secretAudioContainer.classList.toggle('hidden');
    
    if (secretAudioContainer.classList.contains('hidden')) {
      secretAudioPlayer.pause();
      secretAudioPlayer.currentTime = 0;
    }
  });
}

// SLIDESHOW LOGIC
const albumScroll = document.getElementById("albumScroll");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const albumImages = document.querySelectorAll('.album-img');

let isPaused = false;
let scrollSpeed = 1.5;

function autoScroll() {
  if (!isPaused && albumScroll) {
    albumScroll.scrollLeft += scrollSpeed;
    
    if (albumScroll.scrollLeft >= albumScroll.scrollWidth - albumScroll.clientWidth) {
      albumScroll.scrollLeft = 0;
    }
  }
  requestAnimationFrame(autoScroll);
}

requestAnimationFrame(autoScroll);

nextBtn.addEventListener('click', () => {
  albumScroll.scrollLeft += 265;
});

prevBtn.addEventListener('click', () => {
  albumScroll.scrollLeft -= 265;
});

albumScroll.addEventListener('mouseenter', () => {
  isPaused = true;
});

albumScroll.addEventListener('mouseleave', () => {
  isPaused = false;
});

albumImages.forEach(img => {
  img.addEventListener('click', () => {
    isPaused = true;
    
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    const bigImg = document.createElement('img');
    bigImg.src = img.src;
    bigImg.className = 'lightbox-img';
    overlay.appendChild(bigImg);
    document.body.appendChild(overlay);

    overlay.addEventListener('click', () => {
      document.body.removeChild(overlay);
      isPaused = false;
    });
  });
});