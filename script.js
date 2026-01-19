const startDate = new Date('2025-11-05T00:00:00');

// --- CLOCK & TIMER ---
function updateTime() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('th-TH', {hour:'2-digit', minute:'2-digit'});
    const dateOptions = { weekday: 'long', day: 'numeric', month: 'long' };
    const dateStr = now.toLocaleDateString('en-US', dateOptions);
    
    document.getElementById('lock-time').innerText = timeStr;
    document.getElementById('lock-date').innerText = dateStr;
    document.getElementById('sb-time').innerText = timeStr;

    const diff = now - startDate;
    if(diff > 0) {
        document.getElementById('d').innerText = Math.floor(diff/86400000);
        document.getElementById('h').innerText = Math.floor((diff%86400000)/3600000);
        document.getElementById('m').innerText = Math.floor((diff%3600000)/60000);
        document.getElementById('s').innerText = Math.floor((diff%60000)/1000);
    }
}
setInterval(updateTime, 1000); updateTime();

// --- UNLOCK / LOCK ---
function unlockDevice() {
    const bgm = document.getElementById('bgm');
    if(bgm.paused) bgm.play().catch(()=>{});
    
    document.getElementById('lock-screen').classList.add('unlocked');
    setTimeout(() => {
        document.getElementById('home-screen').classList.add('fade-in');
    }, 100);
}

function lockDevice() {
    goHome();
    document.getElementById('home-screen').classList.remove('fade-in');
    setTimeout(() => {
        document.getElementById('lock-screen').classList.remove('unlocked');
    }, 300);
}

// --- APP SYSTEM (ZOOM) ---
function openApp(appId, element) {
    document.body.classList.add('app-open');
    document.querySelectorAll('.app-window').forEach(el => el.classList.remove('active'));
    
    const app = document.getElementById(`app-${appId}`);
    if(app) {
        if(element) {
            const rect = element.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            app.style.transformOrigin = `${x}px ${y}px`;
        } else {
            app.style.transformOrigin = 'center';
        }

        app.classList.add('active');
        if(appId === 'gallery') setTimeout(updateCarousel, 50); // Fix rendering
    }
}

function closeApp(appId) {
    goHome();
}

function goHome() {
    document.body.classList.remove('app-open');
    document.querySelectorAll('.app-window').forEach(el => el.classList.remove('active'));
    
    // Reset Story State
    setTimeout(() => {
        const env = document.getElementById('envelope-container');
        const tl = document.getElementById('timeline-content');
        const wrapper = document.querySelector('.envelope-wrapper');
        env.style.display = 'flex';
        env.style.opacity = '1';
        tl.style.display = 'none';
        wrapper.classList.remove('open');
    }, 500);
}

// --- STORY ---
function openEnvelope() {
    const envelope = document.querySelector('.envelope-wrapper');
    envelope.classList.add('open');
    document.querySelector('.tap-hint-letter').style.opacity = '0';
}

function finishLetter(event) {
    event.stopPropagation();
    const envContainer = document.getElementById('envelope-container');
    envContainer.style.opacity = '0';
    setTimeout(() => {
        envContainer.style.display = 'none';
        const timeline = document.getElementById('timeline-content');
        timeline.style.display = 'block';
        setTimeout(() => timeline.style.opacity = '1', 50);
    }, 500);
}

// --- GALLERY ---
let carouselIndex = 2; const totalItems = 5;
function updateCarousel() {
    const items = document.querySelectorAll('.c-item');
    items.forEach((item, i) => {
        let offset = i - carouselIndex;
        let zIndex = 100 - Math.abs(offset);
        let translateX = offset * 160;
        let translateZ = Math.abs(offset) * -120;
        let rotateY = offset * -30;
        let opacity = Math.abs(offset) > 2 ? 0 : 1;

        item.style.transform = `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg)`;
        item.style.zIndex = zIndex;
        item.style.opacity = opacity;

        if (offset === 0) {
            item.classList.add('active');
            item.classList.remove('inactive');
        } else {
            item.classList.add('inactive');
            item.classList.remove('active');
        }
    });
}
function nextItem() { if(carouselIndex < totalItems-1) { carouselIndex++; updateCarousel(); } }
function prevItem() { if(carouselIndex > 0) { carouselIndex--; updateCarousel(); } }
function selectItem(i) { carouselIndex = i; updateCarousel(); }

// Swipe
let touchStartX = 0; let touchEndX = 0;
const galleryContainer = document.getElementById('carousel-3d');
if(galleryContainer){
    galleryContainer.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX, {passive: true});
    galleryContainer.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) nextItem();
        if (touchEndX - touchStartX > 50) prevItem();
    }, {passive: true});
}

// --- GAME ---
function checkPass() {
    if(document.getElementById('passcode').value === '051168') {
        document.getElementById('game-stage-1').style.display='none';
        document.getElementById('game-stage-2').style.display='block';
    } else {
        document.getElementById('game-msg').innerText = 'Wrong Passcode!';
    }
}

let clicks = 0;
function clickLove() {
    clicks += 10;
    document.getElementById('love-bar').style.width = clicks + '%';
    const btn = document.querySelector('.heart-clicker');
    btn.style.transform = 'scale(0.8)';
    setTimeout(() => btn.style.transform = 'scale(1)', 100);

    if(clicks >= 100) {
        setTimeout(() => {
            document.getElementById('game-stage-2').style.display='none';
            document.getElementById('game-reward').style.display='block';
        }, 500);
    }
}

function toggleMusic() {
    const bgm = document.getElementById('bgm');
    if(bgm.paused) bgm.play(); else bgm.pause();
}