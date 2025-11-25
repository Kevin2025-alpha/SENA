// ============================================
// PÁGINA NAVIDEÑA SENA - EFECTOS INTERACTIVOS
// ============================================

let musicToggleElement = null;
let christmasMusicElement = null;
let isMusicPlaying = false;

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎄 ¡Feliz Navidad SENA 2025! 🎄');
    
    // Inicializar todos los efectos
    initWelcomeExperience();
    createSnowflakes();
    createChristmasLights();
    createFloatingGifts();
    initCountdown();
    setupMusicControl();
    initWishWall();
    initGalleryModal();
    
    console.log('✨ Página navideña cargada correctamente');
});

// ============================================
// 0. EXPERIENCIA DE BIENVENIDA
// ============================================

function initWelcomeExperience() {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const enterButton = document.getElementById('enterCelebration');
    const mainContent = document.getElementById('mainContent');
    
    if (!welcomeScreen || !enterButton || !mainContent) return;
    
    enterButton.addEventListener('click', () => {
        welcomeScreen.classList.add('is-hidden');
        welcomeScreen.setAttribute('aria-hidden', 'true');
        mainContent.removeAttribute('hidden');
        mainContent.setAttribute('aria-hidden', 'false');
        document.body.classList.remove('has-welcome-screen');
        
        setTimeout(() => {
            if (welcomeScreen.parentNode) {
                welcomeScreen.parentNode.removeChild(welcomeScreen);
            }
        }, 500);
        
        playChristmasMusic();
    });
}

// ============================================
// 1. COPOS DE NIEVE
// ============================================

function createSnowflakes() {
    const container = document.getElementById('snowflakes');
    if (!container) return;
    
    const snowflakesCount = 50;
    const snowflakes = ['❄', '❅', '❆', '⛄', '❋'];
    
    for (let i = 0; i < snowflakesCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.top = Math.random() * 100 + '%';
        snowflake.style.fontSize = (Math.random() * 20 + 10) + 'px';
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        snowflake.style.animation = `snowfall ${duration}s linear ${delay}s infinite`;
        
        container.appendChild(snowflake);
    }
}

// ============================================
// 2. LUCES NAVIDEÑAS
// ============================================

function createChristmasLights() {
    const container = document.getElementById('christmasLights');
    if (!container) return;
    
    const colors = ['#ff0000', '#00ff00', '#ffff00', '#ff00ff', '#00ffff', '#ffa500'];
    const lightCount = 30;
    
    for (let i = 0; i < lightCount; i++) {
        const light = document.createElement('div');
        light.className = 'light';
        light.style.left = Math.random() * 100 + '%';
        light.style.top = Math.random() * 30 + '%';
        light.style.color = colors[Math.floor(Math.random() * colors.length)];
        light.style.backgroundColor = light.style.color;
        light.style.animationDelay = (Math.random() * 1.5) + 's';
        light.innerHTML = '💡';
        
        container.appendChild(light);
    }
}

// ============================================
// 3. REGALOS FLOTANTES
// ============================================

function createFloatingGifts() {
    const container = document.getElementById('floatingGifts');
    if (!container) return;
    
    const gifts = ['🎁', '🎀', '🎉', '🎊'];
    const giftCount = 10;
    
    for (let i = 0; i < giftCount; i++) {
        const gift = document.createElement('div');
        gift.className = 'gift';
        gift.innerHTML = gifts[Math.floor(Math.random() * gifts.length)];
        gift.style.left = Math.random() * 100 + '%';
        gift.style.top = Math.random() * 100 + '%';
        gift.style.animationDuration = (Math.random() * 4 + 3) + 's';
        gift.style.animationDelay = (Math.random() * 2) + 's';
        
        container.appendChild(gift);
    }
}

// ============================================
// 4. COUNTDOWN A NAVIDAD
// ============================================

function initCountdown() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (!daysEl || !hoursEl || !minutesEl) return;
    
    function updateCountdown() {
        const now = new Date();
        const currentYear = now.getFullYear();
        let christmas = new Date(currentYear, 11, 25); // 25 de diciembre
        
        // Si ya pasó Navidad este año, usar el próximo año
        if (now > christmas) {
            christmas = new Date(currentYear + 1, 11, 25);
        }
        
        const diff = christmas - now;
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Formatear con ceros a la izquierda
        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        
        if (secondsEl) {
            secondsEl.textContent = String(seconds).padStart(2, '0');
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000); // Actualizar cada segundo
}

// ============================================
// 5. CONTROL DE MÚSICA
// ============================================

function setupMusicControl() {
    musicToggleElement = document.getElementById('musicToggle');
    christmasMusicElement = document.getElementById('christmasMusic');
    
    if (!musicToggleElement || !christmasMusicElement) return;
    
    musicToggleElement.addEventListener('click', function() {
        if (isMusicPlaying) {
            pauseChristmasMusic();
        } else {
            playChristmasMusic();
        }
    });
}

function playChristmasMusic() {
    if (!christmasMusicElement) return;
    
    christmasMusicElement.play()
        .then(() => {
            if (musicToggleElement) {
                musicToggleElement.textContent = '🎵';
            }
            isMusicPlaying = true;
        })
        .catch(err => {
            console.log('No se pudo reproducir la música:', err);
            showNotification('Activa la música manualmente en tu navegador', true);
        });
}

function pauseChristmasMusic() {
    if (!christmasMusicElement) return;
    
    christmasMusicElement.pause();
    if (musicToggleElement) {
        musicToggleElement.textContent = '🔇';
    }
    isMusicPlaying = false;
}

// ============================================
// 6. MURO DE DESEOS
// ============================================

function initWishWall() {
    const form = document.getElementById('wishForm');
    const wishList = document.getElementById('wishList');
    
    if (!form || !wishList) return;
    
    form.addEventListener('submit', event => {
        event.preventDefault();
        
        const name = form.wishName.value.trim();
        const message = form.wishMessage.value.trim();
        
        if (!name || !message) {
            showNotification('Escribe tu nombre y deseo para compartirlo ✨', true);
            return;
        }
        
        const wishItem = document.createElement('li');
        wishItem.innerHTML = `<strong>${name}:</strong> ${message}`;
        wishItem.style.animation = 'slideInRight 0.4s ease-out';
        
        wishList.prepend(wishItem);
        
        while (wishList.children.length > 5) {
            wishList.removeChild(wishList.lastElementChild);
        }
        
        form.reset();
        showNotification('¡Gracias por compartir tu deseo! 🎁');
    });
}

// ============================================
// 7. NOTIFICACIONES
// ============================================

function showNotification(message, isError = false) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${isError ? 'linear-gradient(135deg, #dc3545, #c82333)' : 'linear-gradient(135deg, #28a745, #20c997)'};
        color: white;
        padding: 1.2rem 2rem;
        border-radius: 15px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.4);
        z-index: 10000;
        font-weight: bold;
        font-size: 1rem;
        max-width: 300px;
        animation: slideInRight 0.4s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// ============================================
// 7. ANIMACIONES DE SCROLL
// ============================================

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    // Aplicar efecto parallax a los elementos de fondo
    const snowflakes = document.getElementById('snowflakes');
    if (snowflakes) {
        snowflakes.style.transform = `translateY(${scrollY * 0.2}px)`;
    }
});

// ============================================
// 8. AGREGAR ESTILOS DINÁMICOS
// ============================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(150%) scale(0.8);
            opacity: 0;
        }
        to {
            transform: translateX(0) scale(1);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0) scale(1);
            opacity: 1;
        }
        to {
            transform: translateX(150%) scale(0.8);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// FIN DEL SCRIPT
// ============================================


