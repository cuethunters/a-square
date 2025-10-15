// Application Data
const siteData = {
  memoryTimeline: [
    { date: '2025-02-19', title: 'First Hello', description: 'The day our beautiful journey began' },
    { date: '2025-03-01', title: 'First Month', description: '30 days of endless conversations' },
    { date: '2025-04-14', title: 'First Fight & Makeup', description: 'Learning to love even through disagreements' },
    { date: '2025-06-01', title: '100 Days Together', description: 'A milestone of pure happiness' },
    { date: '2025-08-15', title: 'First Adventure', description: 'Creating memories beyond our phones' }
  ],
  loveQuotes: [
    "In your eyes, I found my home, in your heart, I found my love",
    "You are my today and all of my tomorrows",
    "Every love story is beautiful, but ours is my favorite",
    "You make me want to be a better person every single day",
    "With you, forever feels like just the beginning"
  ],
  dailyMessages: [
    "Today I'm grateful for your beautiful smile that brightens my world",
    "Your love is the reason I believe in magic",
    "Every moment with you feels like a dream come true",
    "You are my sunshine on the cloudiest days",
    "In a world full of chaos, you are my peace"
  ],
  loveCalculatorMetrics: {
    emotional: 97,
    physical: 94,
    mental: 96,
    spiritual: 98
  },
  coupleAchievements: [
    { name: 'First Month', description: '30 days of love', icon: '🌟', unlocked: true },
    { name: 'Message Master', description: '10,000+ messages sent', icon: '💬', unlocked: true },
    { name: 'Photo Collector', description: '64+ photos shared', icon: '📸', unlocked: true },
    { name: 'Song Curator', description: 'Created love playlist', icon: '🎵', unlocked: true },
    { name: 'Heart Keeper', description: '1000+ hearts exchanged', icon: '💖', unlocked: false }
  ],
  weatherForecasts: [
    "Sunny with a chance of cuddles",
    "Heart-warming with gentle love breezes",
    "Romantic storms with rainbow kisses ahead",
    "Perfect weather for holding hands",
    "Love is in the air - 100% chance of happiness"
  ],
  secretMessage: "You are the missing piece I never knew I needed. Every day with you feels like coming home. I love you more than words could ever express, my beautiful Anushka. ✨💖✨",
  relationshipStart: new Date('2025-02-19'),
  songs: [
    {
      title: "The Power Of Love",
      artist: "Céline Dion",
      thumbnail: "https://img.youtube.com/vi/Y8HOfcYWZoo/mqdefault.jpg",
      url: "https://www.youtube.com/watch?v=Y8HOfcYWZoo&list=PLD7541336B0EF26A9&ab_channel=CelineDionVEVO"
    },
    {
      title: "Without Me",
      artist: "Eminem",
      thumbnail: "https://img.youtube.com/vi/YVkUvmDQ3HY/mqdefault.jpg",
      url: "https://www.youtube.com/watch?v=YVkUvmDQ3HY&ab_channel=EminemVEVO"
    },
    {
      title: "Hotline Bling",
      artist: "Drake",
      thumbnail: "https://img.youtube.com/vi/uxpDa-c-4Mc/mqdefault.jpg",
      url: "https://www.youtube.com/watch?v=uxpDa-c-4Mc&ab_channel=DrakeVEVO"
    }
  ],
  loveReasons: [
    "Your infectious laugh that can brighten up any room.",
    "The way you care so deeply for the people you love.",
    "Your incredible strength and resilience in everything you do.",
    "How your eyes light up when you talk about something you're passionate about.",
    "Your kindness to everyone, even strangers.",
    "The feeling of your hand in mine – it just fits perfectly."
  ],
  wheelPrizes: [
    { text: "A Big Hug", color: "#fecdd3" },
    { text: "Movie Night", color: "#fbcfe8" },
    { text: "Your Fav Takeout", color: "#f9a8d4" },
    { text: "Ice Cream Date", color: "#f472b6" },
    { text: "A Long Walk", color: "#ec4899" },
    { text: "A Weekend Trip", color: "#db2777" },
    { text: "My Treat!", color: "#be185d" },
    { text: "Endless Kisses", color: "#9d174d" }
  ],
  chatStats: {
    totalMessages: 15847,
    amitMessages: 7923,
    anushkaMessages: 7924,
    topEmojis: [
      { emoji: "❤️", count: 1247 },
      { emoji: "😘", count: 892 },
      { emoji: "😊", count: 734 },
      { emoji: "🥰", count: 623 },
      { emoji: "😍", count: 567 },
      { emoji: "💕", count: 445 },
      { emoji: "🤗", count: 334 },
      { emoji: "😂", count: 298 },
      { emoji: "💖", count: 267 },
      { emoji: "🌟", count: 234 }
    ],
    topWords: ["love", "miss", "baby", "beautiful", "happy", "always", "forever", "sweet", "amazing", "perfect"]
  }
};

// State management
let currentPhotoIndex = 0;
let isSpinning = false;
let currentQuoteIndex = 0;
let quoteInterval;
let kissCount = 0;
let heartAnimationId = 0;

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  showLoadingScreen();
});

function initializeApp() {
  setupTimer();
  setupAnniversaryCountdown();
  renderMemoryTimeline();
  setupLoveQuotesCarousel();
  setupDailyMessage();
  renderSongs();
  renderPhotos();
  setupEnhancedLoveCalculator();
  setupVirtualKissCounter();
  setupLoveWeather();
  renderCoupleAchievements();
  setupEnhancedLoveMeter();
  renderLoveReasons();
  renderEnhancedChatEmojis();
  renderChatWords();
  setupPhotoModal();
  setupSpinWheel();
  setupCompatibilityMeter();
  setupSmoothScrolling();
  createFloatingHearts();
  setupParallaxScrolling();
  
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Loading screen functionality
function showLoadingScreen() {
  const loadingScreen = document.getElementById('loadingScreen');
  const loadingProgress = document.querySelector('.loading-progress');
  
  // Animate loading progress
  setTimeout(() => {
    loadingProgress.style.width = '100%';
  }, 500);
  
  // Hide loading screen and start app
  setTimeout(() => {
    loadingScreen.classList.add('hidden');
    initializeApp();
  }, 3000);
}

// Floating hearts background
function createFloatingHearts() {
  const heartsContainer = document.getElementById('floatingHearts');
  const heartColors = ['#ff69b4', '#ff1493', '#db7093', '#c71585', '#ff6eb4'];
  const heartSizes = ['10px', '15px', '20px', '25px'];
  const heartSymbols = ['♥', '❤️', '💕', '💖', '💗', '💘', '💙', '💚', '💛', '💜'];
  
  function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart-bg';
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = heartSizes[Math.floor(Math.random() * heartSizes.length)];
    heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
    heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
      }
    }, 8000);
  }
  
  // Create hearts periodically
  setInterval(createHeart, 800);
  
  // Create initial hearts
  for (let i = 0; i < 5; i++) {
    setTimeout(createHeart, i * 200);
  }
}

// Anniversary countdown
function setupAnniversaryCountdown() {
  function updateAnniversaryCountdown() {
    const now = new Date();
    const relationshipStart = new Date('2025-02-19');
    
    // Calculate next monthly anniversary
    let nextAnniversary = new Date(now.getFullYear(), now.getMonth() + 1, relationshipStart.getDate());
    if (now.getDate() >= relationshipStart.getDate()) {
      nextAnniversary = new Date(now.getFullYear(), now.getMonth() + 1, relationshipStart.getDate());
    } else {
      nextAnniversary = new Date(now.getFullYear(), now.getMonth(), relationshipStart.getDate());
    }
    
    const diff = nextAnniversary - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    document.getElementById('annivDays').textContent = days;
    document.getElementById('annivHours').textContent = hours;
    document.getElementById('annivMinutes').textContent = minutes;
  }
  
  updateAnniversaryCountdown();
  setInterval(updateAnniversaryCountdown, 60000); // Update every minute
}

// Memory timeline
function renderMemoryTimeline() {
  const timeline = document.getElementById('memoryTimeline');
  
  siteData.memoryTimeline.forEach((memory, index) => {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    
    const date = new Date(memory.date);
    const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    timelineItem.innerHTML = `
      <div class="timeline-content">
        <h3 class="timeline-title">${memory.title}</h3>
        <p class="timeline-description">${memory.description}</p>
      </div>
      <div class="timeline-date">${formattedDate}</div>
    `;
    
    timelineItem.addEventListener('click', () => {
      timelineItem.style.transform = 'scale(1.05)';
      setTimeout(() => {
        timelineItem.style.transform = 'scale(1)';
      }, 200);
    });
    
    timeline.appendChild(timelineItem);
  });
}

// Love quotes carousel
function setupLoveQuotesCarousel() {
  const quoteText = document.getElementById('quoteText');
  const quoteDots = document.getElementById('quoteDots');
  
  // Create dots
  siteData.loveQuotes.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = `quote-dot ${index === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => showQuote(index));
    quoteDots.appendChild(dot);
  });
  
  function showQuote(index) {
    currentQuoteIndex = index;
    quoteText.textContent = `"${siteData.loveQuotes[index]}"`;
    
    // Update dots
    document.querySelectorAll('.quote-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }
  
  function nextQuote() {
    currentQuoteIndex = (currentQuoteIndex + 1) % siteData.loveQuotes.length;
    showQuote(currentQuoteIndex);
  }
  
  // Auto-rotate quotes
  quoteInterval = setInterval(nextQuote, 4000);
  
  // Pause on hover
  const quoteDisplay = document.getElementById('quoteDisplay');
  quoteDisplay.addEventListener('mouseenter', () => clearInterval(quoteInterval));
  quoteDisplay.addEventListener('mouseleave', () => {
    quoteInterval = setInterval(nextQuote, 4000);
  });
}

// Daily message
function setupDailyMessage() {
  const dailyMessage = document.getElementById('dailyMessage');
  const messageDate = document.getElementById('messageDate');
  
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  const messageIndex = dayOfYear % siteData.dailyMessages.length;
  
  dailyMessage.textContent = siteData.dailyMessages[messageIndex];
  messageDate.textContent = today.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
}

// Enhanced love calculator
function setupEnhancedLoveCalculator() {
  const calculateBtn = document.getElementById('calculateEnhanced');
  
  calculateBtn.addEventListener('click', () => {
    animateMetrics();
  });
}

function animateMetrics() {
  const metricFills = document.querySelectorAll('.metric-fill');
  const calculateBtn = document.getElementById('calculateEnhanced');
  
  calculateBtn.disabled = true;
  calculateBtn.textContent = 'Calculating...';
  
  metricFills.forEach((fill, index) => {
    setTimeout(() => {
      const percentage = fill.getAttribute('data-percentage');
      fill.style.width = percentage + '%';
    }, index * 300);
  });
  
  setTimeout(() => {
    calculateBtn.disabled = false;
    calculateBtn.textContent = 'Calculate Again!';
  }, 2000);
}

// Virtual kiss counter
function setupVirtualKissCounter() {
  const kissButton = document.getElementById('kissButton');
  const kissCountDisplay = document.getElementById('kissCount');
  const kissEffects = document.getElementById('kissEffects');
  
  kissCountDisplay.textContent = kissCount;
  
  kissButton.addEventListener('click', () => {
    kissCount++;
    kissCountDisplay.textContent = kissCount;
    
    // Create heart explosion effect
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        createHeartExplosion(kissEffects);
      }, i * 50);
    }
    
    // Button feedback
    kissButton.style.transform = 'scale(1.2)';
    setTimeout(() => {
      kissButton.style.transform = 'scale(1)';
    }, 150);
  });
}

function createHeartExplosion(container) {
  const heart = document.createElement('div');
  heart.className = 'heart-explosion';
  heart.textContent = ['❤️', '💕', '💖', '💗', '💞'][Math.floor(Math.random() * 5)];
  
  // Random position around the button
  const x = (Math.random() - 0.5) * 200;
  const y = (Math.random() - 0.5) * 200;
  
  heart.style.left = '50%';
  heart.style.top = '50%';
  heart.style.setProperty('--random-x', x + 'px');
  heart.style.setProperty('--random-y', y + 'px');
  
  container.appendChild(heart);
  
  setTimeout(() => {
    if (heart.parentNode) {
      heart.parentNode.removeChild(heart);
    }
  }, 1000);
}

// Love weather
function setupLoveWeather() {
  const weatherForecast = document.getElementById('loveWeather');
  const weatherRefresh = document.getElementById('weatherRefresh');
  
  function updateWeather() {
    const randomIndex = Math.floor(Math.random() * siteData.weatherForecasts.length);
    weatherForecast.textContent = siteData.weatherForecasts[randomIndex];
  }
  
  weatherRefresh.addEventListener('click', updateWeather);
  
  // Set initial weather
  updateWeather();
}

// Couple achievements
function renderCoupleAchievements() {
  const achievementsGrid = document.getElementById('achievementsGrid');
  
  siteData.coupleAchievements.forEach(achievement => {
    const achievementCard = document.createElement('div');
    achievementCard.className = `achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`;
    
    achievementCard.innerHTML = `
      <div class="achievement-icon">${achievement.icon}</div>
      <div class="achievement-name">${achievement.name}</div>
      <div class="achievement-description">${achievement.description}</div>
    `;
    
    if (achievement.unlocked) {
      achievementCard.addEventListener('click', () => {
        achievementCard.style.animation = 'bounceIn 0.6s ease';
        setTimeout(() => {
          achievementCard.style.animation = '';
        }, 600);
      });
    }
    
    achievementsGrid.appendChild(achievementCard);
  });
}

// Enhanced love meter
function setupEnhancedLoveMeter() {
  const meterPercentage = document.getElementById('meterPercentage');
  let currentPercentage = 95;
  
  setInterval(() => {
    // Slight variations in love percentage
    const variation = Math.random() * 4 - 2; // -2 to +2
    const newPercentage = Math.max(90, Math.min(100, currentPercentage + variation));
    currentPercentage = newPercentage;
    meterPercentage.textContent = Math.round(currentPercentage) + '%';
  }, 3000);
}

// Secret message functionality
function revealSecret() {
  const overlay = document.createElement('div');
  overlay.className = 'secret-overlay';
  
  const secretDiv = document.createElement('div');
  secretDiv.className = 'secret-revealed';
  secretDiv.innerHTML = `
    <h3 style="color: var(--color-primary); margin-bottom: var(--space-16);">Secret Message ✨</h3>
    <p style="line-height: 1.6; margin-bottom: var(--space-24);">${siteData.secretMessage}</p>
    <button onclick="closeSecret()" class="btn btn--primary">Close ❤️</button>
  `;
  
  document.body.appendChild(overlay);
  document.body.appendChild(secretDiv);
  document.body.style.overflow = 'hidden';
}

function closeSecret() {
  const overlay = document.querySelector('.secret-overlay');
  const secret = document.querySelector('.secret-revealed');
  
  if (overlay) overlay.remove();
  if (secret) secret.remove();
  document.body.style.overflow = '';
}

// Enhanced emoji stats
function renderEnhancedChatEmojis() {
  const emojiGrid = document.getElementById('emojiGrid');
  
  siteData.chatStats.topEmojis.slice(0, 10).forEach(emojiData => {
    const emojiItem = document.createElement('div');
    emojiItem.className = 'emoji-item';
    
    emojiItem.innerHTML = `
      ${emojiData.emoji}
      <div class="emoji-count">${emojiData.count}</div>
    `;
    
    emojiItem.addEventListener('mouseenter', () => {
      emojiItem.style.animation = 'bounce 0.6s ease';
    });
    
    emojiItem.addEventListener('animationend', () => {
      emojiItem.style.animation = '';
    });
    
    emojiGrid.appendChild(emojiItem);
  });
}

// Parallax scrolling
function setupParallaxScrolling() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(element => {
      const speed = element.dataset.speed || 0.5;
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

// Timer functionality
function setupTimer() {
  function updateTimer() {
    const now = new Date();
    const startDate = siteData.relationshipStart;
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
  }
  
  updateTimer();
  setInterval(updateTimer, 1000);
}

// Render songs
function renderSongs() {
  const songsGrid = document.getElementById('songsGrid');
  
  siteData.songs.forEach(song => {
    const songCard = document.createElement('div');
    songCard.className = 'song-card';
    
    songCard.innerHTML = `
      <img src="${song.thumbnail}" alt="${song.title}" class="song-thumbnail">
      <div class="song-info">
        <h3 class="song-title">${song.title}</h3>
        <p class="song-artist">${song.artist}</p>
        <a href="${song.url}" target="_blank" class="song-link">
          <i data-lucide="play-circle"></i>
          Listen on YouTube
        </a>
      </div>
    `;
    
    songsGrid.appendChild(songCard);
  });
}

// Render photos
function renderPhotos() {
  const photosGrid = document.getElementById('photosGrid');
  const photoCount = 64;
  
  for (let i = 1; i <= photoCount; i++) {
    const photoCard = document.createElement('div');
    photoCard.className = 'photo-card';
    photoCard.style.setProperty('--rotation', `${Math.random() * 10 - 5}deg`);
    
    photoCard.innerHTML = `
      <img src="https://placehold.co/400x400/f9a8d4/ec4899?text=Memory+${i}" alt="Memory ${i}" class="photo-image">
      <p class="photo-caption">Beautiful Memory ${i}</p>
    `;
    
    photoCard.addEventListener('click', () => openPhotoModal(i - 1));
    photosGrid.appendChild(photoCard);
  }
}

// Render love reasons
function renderLoveReasons() {
  const reasonsGrid = document.getElementById('reasonsGrid');
  
  siteData.loveReasons.forEach(reason => {
    const reasonCard = document.createElement('div');
    reasonCard.className = 'reason-card';
    
    reasonCard.innerHTML = `
      <p class="reason-text">${reason}</p>
    `;
    
    reasonsGrid.appendChild(reasonCard);
  });
}

// Legacy function - replaced by renderEnhancedChatEmojis
function renderChatEmojis() {
  // This function is now handled by renderEnhancedChatEmojis
}

// Render chat words
function renderChatWords() {
  const wordsList = document.getElementById('wordsList');
  
  siteData.chatStats.topWords.forEach(word => {
    const wordItem = document.createElement('div');
    wordItem.className = 'word-item';
    wordItem.textContent = word;
    wordsList.appendChild(wordItem);
  });
}

// Photo modal functionality
function setupPhotoModal() {
  const modal = document.getElementById('photoModal');
  const modalImage = document.getElementById('modalImage');
  const modalCounter = document.getElementById('modalCounter');
  const closeBtn = document.getElementById('modalClose');
  const prevBtn = document.getElementById('modalPrev');
  const nextBtn = document.getElementById('modalNext');
  
  closeBtn.addEventListener('click', closePhotoModal);
  prevBtn.addEventListener('click', () => navigatePhoto(-1));
  nextBtn.addEventListener('click', () => navigatePhoto(1));
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closePhotoModal();
  });
  
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    
    if (e.key === 'Escape') closePhotoModal();
    if (e.key === 'ArrowLeft') navigatePhoto(-1);
    if (e.key === 'ArrowRight') navigatePhoto(1);
  });
}

function openPhotoModal(index) {
  currentPhotoIndex = index;
  const modal = document.getElementById('photoModal');
  const modalImage = document.getElementById('modalImage');
  const modalCounter = document.getElementById('modalCounter');
  
  modalImage.src = `https://placehold.co/800x800/f9a8d4/ec4899?text=Memory+${index + 1}`;
  modalImage.alt = `Memory ${index + 1}`;
  modalCounter.textContent = `${index + 1} / 64`;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePhotoModal() {
  const modal = document.getElementById('photoModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function navigatePhoto(direction) {
  currentPhotoIndex += direction;
  if (currentPhotoIndex < 0) currentPhotoIndex = 63;
  if (currentPhotoIndex > 63) currentPhotoIndex = 0;
  
  const modalImage = document.getElementById('modalImage');
  const modalCounter = document.getElementById('modalCounter');
  
  modalImage.src = `https://placehold.co/800x800/f9a8d4/ec4899?text=Memory+${currentPhotoIndex + 1}`;
  modalImage.alt = `Memory ${currentPhotoIndex + 1}`;
  modalCounter.textContent = `${currentPhotoIndex + 1} / 64`;
}

// Spin wheel functionality
function setupSpinWheel() {
  const canvas = document.getElementById('wheelCanvas');
  const ctx = canvas.getContext('2d');
  const spinButton = document.getElementById('spinButton');
  
  drawWheel(ctx, canvas);
  
  spinButton.addEventListener('click', () => {
    if (!isSpinning) {
      spinWheel(ctx, canvas);
    }
  });
}

function drawWheel(ctx, canvas) {
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = 180;
  const prizes = siteData.wheelPrizes;
  const anglePerSegment = (2 * Math.PI) / prizes.length;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  prizes.forEach((prize, index) => {
    const startAngle = index * anglePerSegment;
    const endAngle = (index + 1) * anglePerSegment;
    
    // Draw segment
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = prize.color;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Draw text
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(startAngle + anglePerSegment / 2);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px Inter';
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 2;
    ctx.fillText(prize.text, radius * 0.7, 5);
    ctx.restore();
  });
  
  // Draw center circle
  ctx.beginPath();
  ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
  ctx.fillStyle = '#ec4899';
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 4;
  ctx.stroke();
}

function spinWheel(ctx, canvas) {
  isSpinning = true;
  const spinButton = document.getElementById('spinButton');
  const prizeDisplay = document.getElementById('prizeDisplay');
  
  spinButton.disabled = true;
  prizeDisplay.innerHTML = '';
  
  const prizes = siteData.wheelPrizes;
  const randomAngle = Math.random() * 2 * Math.PI + 4 * Math.PI; // At least 2 full rotations
  const anglePerSegment = (2 * Math.PI) / prizes.length;
  
  let currentAngle = 0;
  const duration = 3000;
  const startTime = Date.now();
  
  function animate() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function for smooth deceleration
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    currentAngle = randomAngle * easedProgress;
    
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(currentAngle);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);
    
    drawWheel(ctx, canvas);
    
    ctx.restore();
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      // Determine winning segment
      const normalizedAngle = (2 * Math.PI - (currentAngle % (2 * Math.PI))) % (2 * Math.PI);
      const winningIndex = Math.floor(normalizedAngle / anglePerSegment);
      const winningPrize = prizes[winningIndex];
      
      // Show result
      setTimeout(() => {
        prizeDisplay.innerHTML = `
          <div class="prize-result">
            🎉 You won: ${winningPrize.text}! 🎉
          </div>
        `;
        
        spinButton.disabled = false;
        isSpinning = false;
      }, 500);
    }
  }
  
  animate();
}

// Compatibility meter
function setupCompatibilityMeter() {
  const calculateButton = document.getElementById('calculateButton');
  
  calculateButton.addEventListener('click', () => {
    animateCompatibilityScore();
  });
}

function animateCompatibilityScore() {
  const meterFill = document.getElementById('meterFill');
  const meterScore = document.getElementById('meterScore');
  const calculateButton = document.getElementById('calculateButton');
  
  calculateButton.disabled = true;
  calculateButton.textContent = 'Calculated!';
  
  // Show 95% immediately
  const finalScore = 95;
  meterFill.style.width = `${finalScore}%`;
  meterScore.textContent = `${finalScore}%`;
  
  // Re-enable button after short delay
  setTimeout(() => {
    calculateButton.disabled = false;
    calculateButton.textContent = 'Calculate Again!';
  }, 1000);
}



// Smooth scrolling for navigation
function setupSmoothScrolling() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed nav
        
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Add some interactive enhancements
document.addEventListener('DOMContentLoaded', function() {
  // Add hover effects to cards
  const cards = document.querySelectorAll('.song-card, .reason-card, .stat-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
  
  // Add parallax effect to hero section
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });
});