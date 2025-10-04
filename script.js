// AAG25 Tournament - Cyberpunk Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen immediately
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
    }
    
    // Initialize all cyberpunk effects immediately
    initCountdown();
    initGlitchEffects();
    initSmoothScrolling();
    initFormHandling();
    initHologramEffects();
    initCyberSounds();
    initParallaxEffects();
    initSpectacularEffects();
    initAchievementSystem();
    initGameHUD();
    
    // Show welcome achievement directly
    setTimeout(() => {
        showAchievement('🎮 ¡Bienvenido al AAG25!', 'Torneo gaming más épico del año');
    }, 1000);
});

// Tournament Schedule (GMT-3)
const tournamentSchedule = [
    { date: '2025-10-03', time: '14:00', event: 'Roblox Brookhaven', phase: 'Clasificatorias' },
    { date: '2025-10-03', time: '15:00', event: 'Minecraft', phase: 'Clasificatorias' },
    { date: '2025-10-03', time: '16:00', event: 'Stumble Guys', phase: 'Clasificatorias' },
    { date: '2025-10-03', time: '17:00', event: 'Among Us', phase: 'Clasificatorias' },
    { date: '2025-10-04', time: '14:00', event: 'Roblox Brookhaven', phase: 'Semifinales' },
    { date: '2025-10-04', time: '15:00', event: 'Minecraft', phase: 'Semifinales' },
    { date: '2025-10-04', time: '16:00', event: 'Stumble Guys', phase: 'Semifinales' },
    { date: '2025-10-04', time: '17:00', event: 'Among Us', phase: 'Semifinales' },
    { date: '2025-10-05', time: '14:00', event: 'Roblox Brookhaven', phase: 'Finales' },
    { date: '2025-10-05', time: '15:00', event: 'Minecraft', phase: 'Finales' },
    { date: '2025-10-05', time: '16:00', event: 'Stumble Guys', phase: 'Finales' },
    { date: '2025-10-05', time: '17:00', event: 'Among Us', phase: 'Finales' },
    { date: '2025-10-12', time: '18:00', event: 'Ceremonia de Clausura', phase: 'Final' }
];

// Countdown Timer with Real Tournament Events
function initCountdown() {
    const countdownTimer = setInterval(function() {
        const now = new Date();
        const nextEvent = getNextEvent(now);
        
        if (!nextEvent) {
            clearInterval(countdownTimer);
            document.getElementById('countdown').innerHTML = '<div class="neon-text">¡TORNEO FINALIZADO!</div>';
            updateEventStatus('Torneo AAG25 Completado');
            return;
        }
        
        // Create event datetime in GMT-3
        const eventDateTime = new Date(`${nextEvent.date}T${nextEvent.time}:00-03:00`);
        const distance = eventDateTime.getTime() - now.getTime();
        
        if (distance < 0) {
            // Event is happening now
            updateEventStatus(`🔴 EN VIVO: ${nextEvent.event} - ${nextEvent.phase}`);
            // Continue to next event
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update countdown display with cyber formatting
        updateCountdownDisplay('days', days);
        updateCountdownDisplay('hours', hours);
        updateCountdownDisplay('minutes', minutes);
        updateCountdownDisplay('seconds', seconds);
        
        // Update next event info
        updateNextEventInfo(nextEvent);
        
    }, 1000);
}

// Get next scheduled event
function getNextEvent(currentTime) {
    const now = currentTime.getTime();
    
    for (const event of tournamentSchedule) {
        const eventDateTime = new Date(`${event.date}T${event.time}:00-03:00`);
        const eventEndTime = new Date(eventDateTime.getTime() + (60 * 60 * 1000)); // +1 hour duration
        
        // If event hasn't ended yet
        if (eventEndTime.getTime() > now) {
            return event;
        }
    }
    
    return null; // No more events
}

// Update event status display
function updateEventStatus(status) {
    const statusElement = document.querySelector('.event-status');
    if (statusElement) {
        statusElement.textContent = status;
        statusElement.classList.add('pulse-animation');
        setTimeout(() => statusElement.classList.remove('pulse-animation'), 1000);
    }
}

// Update next event information
function updateNextEventInfo(event) {
    // Update existing event status instead of creating new elements
    const statusElement = document.querySelector('.event-status');
    if (statusElement && !statusElement.textContent.includes('EN VIVO')) {
        statusElement.innerHTML = `
            🎮 PRÓXIMO: ${event.event} - ${event.phase}<br>
            <small style="font-size: 0.8em; opacity: 0.8;">${formatEventTime(event.date, event.time)}</small>
        `;
    }
}

// Format event time for display
function formatEventTime(date, time) {
    const eventDate = new Date(`${date}T${time}:00-03:00`);
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'America/Argentina/Buenos_Aires'
    };
    return eventDate.toLocaleDateString('es-ES', options);
}

function updateCountdownDisplay(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        const formattedValue = value.toString().padStart(2, '0');
        element.textContent = formattedValue;
        
        // Add glitch effect on change
        if (element.textContent !== formattedValue) {
            element.classList.add('glitch-animation');
            setTimeout(() => element.classList.remove('glitch-animation'), 300);
        }
    }
}

// Enhanced Glitch Effects
function initGlitchEffects() {
    // Random glitch effects on page elements
    const glitchElements = document.querySelectorAll('.glitch');
    
    glitchElements.forEach(element => {
        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance every interval
                triggerGlitch(element);
            }
        }, 2000);
    });
    
    // Glitch effect on scroll
    window.addEventListener('scroll', () => {
        if (Math.random() < 0.05) { // 5% chance on scroll
            const randomElement = glitchElements[Math.floor(Math.random() * glitchElements.length)];
            if (randomElement) {
                triggerGlitch(randomElement);
            }
        }
    });
}

function triggerGlitch(element) {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = 'textGlitch 0.3s ease-out';
    
    setTimeout(() => {
        element.style.animation = '';
    }, 300);
}

// Smooth Scrolling with Cyberpunk Effects
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Add cyber transition effect
                document.body.style.transition = 'filter 0.3s ease';
                document.body.style.filter = 'hue-rotate(180deg)';
                
                setTimeout(() => {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    document.body.style.filter = '';
                }, 150);
                
                setTimeout(() => {
                    document.body.style.transition = '';
                }, 450);
            }
        });
    });
}

// Form Handling with Cyber Effects
function initFormHandling() {
    const form = document.getElementById('regForm');
    const inputs = form.querySelectorAll('input, select');
    
    // Add cyber typing effect to inputs
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.classList.add('cyber-focus');
            playSound('focus');
        });
        
        input.addEventListener('blur', function() {
            this.parentNode.classList.remove('cyber-focus');
        });
        
        input.addEventListener('input', function() {
            if (Math.random() < 0.3) { // 30% chance
                playSound('type');
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = document.querySelector('.btn-register');
        const originalText = submitBtn.querySelector('span').textContent;
        
        // Cyber loading effect
        submitBtn.querySelector('span').textContent = 'PROCESANDO...';
        submitBtn.style.animation = 'pulse 1s infinite';
        
        // Simulate registration process
        setTimeout(() => {
            submitBtn.querySelector('span').textContent = 'REGISTRO COMPLETO!';
            submitBtn.style.backgroundColor = 'rgba(0, 255, 65, 0.3)';
            submitBtn.style.borderColor = 'var(--neon-green)';
            submitBtn.style.animation = '';
            
            // Show success message
            showCyberNotification('¡Registro exitoso! Bienvenido al futuro del gaming.', 'success');
            
            // Reset form after delay
            setTimeout(() => {
                form.reset();
                submitBtn.querySelector('span').textContent = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.style.borderColor = '';
            }, 3000);
        }, 2000);
        
        playSound('submit');
    });
}

// Hologram Effects
function initHologramEffects() {
    const hologramImg = document.querySelector('.hologram-img');
    
    if (hologramImg) {
        // Mouse interaction effects
        hologramImg.addEventListener('mouseenter', function() {
            this.style.animation = 'hologramFloat 1s ease-in-out infinite, hologramGlow 2s ease-in-out infinite';
            playSound('hologram');
        });
        
        hologramImg.addEventListener('mouseleave', function() {
            this.style.animation = 'hologramFloat 3s ease-in-out infinite';
        });
        
        // Random hologram flicker
        setInterval(() => {
            if (Math.random() < 0.1) {
                hologramImg.style.opacity = '0.7';
                setTimeout(() => {
                    hologramImg.style.opacity = '1';
                }, 100);
            }
        }, 3000);
    }
}

// Enhanced Gaming Sound Effects (Web Audio API)
function initCyberSounds() {
    try {
        window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        initGameSpecificSounds();
    } catch (e) {
        console.log('Web Audio API not supported');
    }
}

// Game-specific sound interactions
function initGameSpecificSounds() {
    // Add click sounds to event items
    const eventItems = document.querySelectorAll('.event-item');
    eventItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            if (item.classList.contains('lightning-event')) {
                playGameSound('lightning');
            } else if (item.classList.contains('final-event')) {
                playGameSound('epic');
            } else if (item.classList.contains('opening')) {
                playGameSound('fanfare');
            } else {
                playGameSound('hover');
            }
        });
        
        item.addEventListener('click', () => {
            playGameSound('select');
            showGameInfo(item);
        });
    });
    
    // Add anime-style interactions
    initAnimeEffects();
}

// Anime-style visual effects
function initAnimeEffects() {
    // Sparkle effects on hover
    const scheduleWeeks = document.querySelectorAll('.schedule-week');
    scheduleWeeks.forEach(week => {
        week.addEventListener('mouseenter', () => {
            createSparkleEffect(week);
        });
    });
    
    // Power-up effect for lightning tournaments
    const lightningEvents = document.querySelectorAll('.lightning-event');
    lightningEvents.forEach(event => {
        setInterval(() => {
            if (Math.random() < 0.1) {
                createLightningEffect(event);
            }
        }, 2000);
    });
}

function playSound(type) {
    if (!window.audioContext) return;
    
    const ctx = window.audioContext;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Different sounds for different actions
    switch(type) {
        case 'focus':
            oscillator.frequency.setValueAtTime(800, ctx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
            gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
            oscillator.type = 'sine';
            break;
        case 'type':
            oscillator.frequency.setValueAtTime(400, ctx.currentTime);
            gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
            oscillator.type = 'square';
            break;
        case 'submit':
            oscillator.frequency.setValueAtTime(600, ctx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.3);
            gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
            oscillator.type = 'sawtooth';
            break;
        case 'hologram':
            oscillator.frequency.setValueAtTime(1000, ctx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.2);
            oscillator.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.4);
            gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
            oscillator.type = 'triangle';
            break;
    }
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
}

// Enhanced gaming sound effects
function playGameSound(type) {
    if (!window.audioContext) return;
    
    const ctx = window.audioContext;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    switch(type) {
        case 'hover':
            oscillator.frequency.setValueAtTime(440, ctx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
            gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
            oscillator.type = 'sine';
            break;
        case 'select':
            oscillator.frequency.setValueAtTime(880, ctx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.1);
            oscillator.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.2);
            gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
            oscillator.type = 'square';
            break;
        case 'lightning':
            // Lightning sound effect
            oscillator.frequency.setValueAtTime(2000, ctx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
            gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
            oscillator.type = 'sawtooth';
            break;
        case 'epic':
            // Epic final event sound
            oscillator.frequency.setValueAtTime(220, ctx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.2);
            oscillator.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.4);
            gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
            oscillator.type = 'triangle';
            break;
        case 'fanfare':
            // Opening ceremony fanfare
            oscillator.frequency.setValueAtTime(523, ctx.currentTime);
            oscillator.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
            oscillator.frequency.setValueAtTime(1047, ctx.currentTime + 0.3);
            gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
            oscillator.type = 'triangle';
            break;
    }
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
}

// Show game information on click
function showGameInfo(eventElement) {
    const gameName = eventElement.querySelector('.event-name').textContent;
    const gameTime = eventElement.querySelector('.event-time').textContent;
    const gameType = eventElement.querySelector('.event-type').textContent;
    
    const gameInfo = getGameDetails(gameName);
    
    showCyberNotification(
        `🎮 ${gameName}\n⏰ ${gameTime} GMT-3\n🏆 ${gameType}\n${gameInfo}`, 
        'info'
    );
}

// Game details database
function getGameDetails(gameName) {
    const gameDetails = {
        'CLASH ROYALE': '⚔️ Estrategia en tiempo real con cartas',
        'FALL GUYS': '🏃 Battle royale party game',
        'FORTNITE': '🔫 Battle royale con construcción',
        'MOBILE LEGENDS': '⚔️ MOBA 5v5 para móviles',
        'MINECRAFT': '🧱 Construcción y supervivencia',
        'GENSHIN IMPACT': '⭐ RPG mundo abierto gacha',
        'BRAWL STARS': '💥 Arena de combate 3v3',
        'ROBLOX': '🎮 Plataforma multi-juego',
        'VALORANT': '🎯 FPS táctico 5v5',
        'PLATO': '🎲 Colección de mini-juegos',
        'POOL OCHO': '🎱 Billar 8-ball clásico',
        'ML COLISEO 1v1': '⚔️ Duelos 1 vs 1 en Mobile Legends'
    };
    
    for (const [key, value] of Object.entries(gameDetails)) {
        if (gameName.includes(key)) {
            return value;
        }
    }
    
    return '🎮 ¡Prepárate para la batalla!';
}

// Parallax Effects
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax background
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${rate}px)`;
        }
        
        // Parallax hologram
        const hologramContainer = document.querySelector('.hologram-container');
        if (hologramContainer) {
            hologramContainer.style.transform = `translateY(${rate * 0.3}px) rotateY(${scrolled * 0.1}deg)`;
        }
    });
}

// Cyber Notification System
function showCyberNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `cyber-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : 'ⓘ'}</span>
            <span class="notification-message">${message}</span>
        </div>
        <div class="notification-progress"></div>
    `;
    
    // Styles for notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: rgba(0, 0, 0, 0.9);
        border: 2px solid ${type === 'success' ? 'var(--neon-green)' : 'var(--neon-blue)'};
        color: var(--text-primary);
        padding: 1rem;
        border-radius: 5px;
        box-shadow: 0 0 20px ${type === 'success' ? 'var(--neon-green)' : 'var(--neon-blue)'};
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-family: var(--font-secondary);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate progress bar
    const progressBar = notification.querySelector('.notification-progress');
    progressBar.style.cssText = `
        position: absolute;
        bottom: 0;
        left: 0;
        height: 3px;
        background: ${type === 'success' ? 'var(--neon-green)' : 'var(--neon-blue)'};
        width: 100%;
        transform: scaleX(0);
        transform-origin: left;
        animation: progressFill 3s linear forwards;
    `;
    
    // Remove notification
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Additional Cyber Effects
function initAdditionalEffects() {
    // Random screen glitch
    setInterval(() => {
        if (Math.random() < 0.02) { // 2% chance
            document.body.style.filter = 'hue-rotate(180deg) contrast(1.2)';
            setTimeout(() => {
                document.body.style.filter = '';
            }, 100);
        }
    }, 1000);
    
    // Cyber cursor trail
    let mouseTrail = [];
    document.addEventListener('mousemove', (e) => {
        mouseTrail.push({x: e.clientX, y: e.clientY, time: Date.now()});
        
        if (mouseTrail.length > 10) {
            mouseTrail.shift();
        }
        
        // Create trail effect (optional - can be CPU intensive)
        if (Math.random() < 0.1) {
            createCursorTrail(e.clientX, e.clientY);
        }
    });
}

function createCursorTrail(x, y) {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        pointer-events: none;
        width: 4px;
        height: 4px;
        background: var(--neon-pink);
        border-radius: 50%;
        z-index: 9999;
        left: ${x}px;
        top: ${y}px;
        box-shadow: 0 0 10px var(--neon-pink);
        animation: trailFade 0.5s ease-out forwards;
    `;
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        if (trail.parentNode) {
            trail.parentNode.removeChild(trail);
        }
    }, 500);
}

// Enhanced Button Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Register button with spectacular effect
    const registerBtn = document.getElementById('registerBtn');
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            // Trigger epic scroll effect
            document.body.style.filter = 'hue-rotate(180deg)';
            setTimeout(() => {
                document.body.style.filter = '';
            }, 300);
            
            document.getElementById('registro').scrollIntoView({ behavior: 'smooth' });
            playGameSound('select');
            showAchievement('🎯 Objetivo Fijado', 'Te diriges al área de registro');
        });
    }
    
    // Watch button with cinematic effect
    const watchBtn = document.getElementById('watchBtn');
    if (watchBtn) {
        watchBtn.addEventListener('click', function() {
            // Create cinematic effect
            createCinematicEffect();
            showCyberNotification('🎬 Trailer épico próximamente en el metaverso gaming...', 'info');
            playGameSound('epic');
            showAchievement('🎥 Cinéfilo Gamer', 'Anticipas el contenido exclusivo');
        });
    }
    
    // Add hover effects to all buttons
    const allButtons = document.querySelectorAll('button, .btn-primary, .btn-secondary');
    allButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            playGameSound('hover');
            createButtonParticles(button);
        });
    });
});

function createCinematicEffect() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
        z-index: 9998;
        pointer-events: none;
        animation: cinematicSweep 1s ease-out;
    `;
    
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
        }
    }, 1000);
}

function createButtonParticles(button) {
    const rect = button.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: var(--neon-pink);
            border-radius: 50%;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            pointer-events: none;
            z-index: 9999;
            box-shadow: 0 0 10px var(--neon-pink);
            animation: buttonParticleFloat 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
}

// Add button particle animation
const buttonStyle = document.createElement('style');
buttonStyle.textContent += `
    @keyframes cinematicSweep {
        0% { transform: translateX(-100%) skewX(-15deg); }
        100% { transform: translateX(100vw) skewX(-15deg); }
    }
    
    @keyframes buttonParticleFloat {
        0% { 
            transform: scale(0) translateY(0);
            opacity: 1;
        }
        100% { 
            transform: scale(1) translateY(-50px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(buttonStyle);

// CSS Animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes progressFill {
        from { transform: scaleX(0); }
        to { transform: scaleX(1); }
    }
    
    @keyframes trailFade {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0); }
    }
    
    @keyframes hologramGlow {
        0%, 100% { box-shadow: 0 0 20px var(--neon-pink); }
        50% { box-shadow: 0 0 40px var(--neon-pink), 0 0 60px var(--neon-blue); }
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    .cyber-focus .input-glow {
        opacity: 1;
        animation: inputPulse 2s infinite;
    }
    
    @keyframes inputPulse {
        0%, 100% { box-shadow: 0 0 5px var(--neon-green); }
        50% { box-shadow: 0 0 15px var(--neon-green), 0 0 25px var(--neon-green); }
    }
    
    .glitch-animation {
        animation: textGlitch 0.3s ease-out !important;
    }
`;
document.head.appendChild(style);

// Initialize additional effects
initAdditionalEffects();

// Ensure page loads without any loading screen blocking
window.addEventListener('load', function() {
    // Make sure loading screen is completely hidden
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
        loadingScreen.remove(); // Remove completely from DOM
    }
});

// Loading screen removed to prevent blocking issues
// Page loads directly without loading screen

// Achievement System
function initAchievementSystem() {
    // Auto-trigger achievements based on interactions
    let interactionCount = 0;
    
    document.addEventListener('click', () => {
        interactionCount++;
        
        if (interactionCount === 5) {
            showAchievement('👆 Explorador Activo', 'Has explorado la interfaz cyberpunk');
        } else if (interactionCount === 15) {
            showAchievement('🖱️ Navegador Expert', 'Dominas la navegación del sistema');
        } else if (interactionCount === 30) {
            showAchievement('⚡ Maestro del Click', 'Eres un verdadero gamer profesional');
        }
    });
    
    // Scroll-based achievements
    let scrollAchieved = false;
    window.addEventListener('scroll', () => {
        if (!scrollAchieved && window.scrollY > 1000) {
            showAchievement('📜 Descubridor', 'Has explorado el cronograma completo');
            scrollAchieved = true;
        }
    });
}

function showAchievement(title, description, icon = '🏆') {
    const container = document.getElementById('achievementContainer');
    
    const achievement = document.createElement('div');
    achievement.className = 'achievement';
    achievement.innerHTML = `
        <div class="achievement-icon">${icon}</div>
        <div class="achievement-content">
            <h4>${title}</h4>
            <p>${description}</p>
        </div>
    `;
    
    container.appendChild(achievement);
    
    // Play achievement sound
    playGameSound('epic');
    
    // Remove after animation
    setTimeout(() => {
        if (achievement.parentNode) {
            achievement.parentNode.removeChild(achievement);
        }
    }, 4000);
}

// Gaming HUD System
function initGameHUD() {
    // Animate score counter
    animateScore();
    
    // Animate FPS counter
    animateFPS();
    
    // Power level animation
    animatePowerLevel();
}

function animateScore() {
    const scoreElement = document.getElementById('scoreCounter');
    let score = 0;
    const targetScore = Math.floor(Math.random() * 99999) + 10000;
    
    const scoreInterval = setInterval(() => {
        score += Math.floor(Math.random() * 500) + 100;
        if (score > targetScore) score = targetScore;
        
        scoreElement.textContent = score.toString().padStart(5, '0');
        
        if (score >= targetScore) {
            clearInterval(scoreInterval);
        }
    }, 100);
}

function animateFPS() {
    const fpsElement = document.getElementById('fpsCounter');
    
    setInterval(() => {
        const fps = Math.floor(Math.random() * 5) + 58; // 58-62 FPS range
        fpsElement.textContent = fps;
        
        // Change color based on FPS
        if (fps < 60) {
            fpsElement.style.color = 'var(--neon-yellow)';
        } else {
            fpsElement.style.color = 'var(--neon-green)';
        }
    }, 1000);
}

function animatePowerLevel() {
    const powerFill = document.querySelector('.power-fill');
    let power = 85;
    
    setInterval(() => {
        power += (Math.random() - 0.5) * 4;
        if (power > 100) power = 100;
        if (power < 70) power = 70;
        
        powerFill.style.width = power + '%';
        
        // Change color based on power level
        if (power > 90) {
            powerFill.style.background = 'linear-gradient(90deg, var(--neon-green), var(--neon-yellow))';
        } else if (power > 80) {
            powerFill.style.background = 'linear-gradient(90deg, var(--neon-blue), var(--neon-green))';
        } else {
            powerFill.style.background = 'linear-gradient(90deg, var(--neon-yellow), var(--neon-orange))';
        }
    }, 2000);
}

// Spectacular Visual Effects
function initSpectacularEffects() {
    // Create dynamic particles
    createDynamicParticles();
    
    // Enhanced glitch effects
    enhanceGlitchEffects();
    
    // Cyber pulse effects
    initCyberPulse();
}

function createDynamicParticles() {
    const particleContainer = document.querySelector('.cyber-particles');
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: ${getRandomNeonColor()};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: 100%;
            pointer-events: none;
            box-shadow: 0 0 10px currentColor;
            animation: particleFloat ${Math.random() * 3 + 2}s linear forwards;
        `;
        
        particleContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 5000);
    }, 500);
}

function getRandomNeonColor() {
    const colors = [
        'var(--neon-pink)',
        'var(--neon-blue)',
        'var(--neon-purple)',
        'var(--neon-green)',
        'var(--neon-yellow)',
        'var(--neon-orange)'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function enhanceGlitchEffects() {
    setInterval(() => {
        if (Math.random() < 0.1) {
            document.body.style.filter = `
                hue-rotate(${Math.random() * 360}deg) 
                contrast(${1 + Math.random() * 0.5}) 
                brightness(${0.8 + Math.random() * 0.4})
            `;
            
            setTimeout(() => {
                document.body.style.filter = '';
            }, 150);
        }
    }, 2000);
}

function initCyberPulse() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'sectionPulse 1s ease-out';
                
                // Trigger section-specific achievements
                const sectionId = entry.target.id;
                if (sectionId === 'cronograma') {
                    showAchievement('📅 Planificador Estratégico', 'Has revisado el cronograma completo');
                } else if (sectionId === 'registro') {
                    showAchievement('📝 Futuro Competidor', 'Estás listo para registrarte');
                }
            }
        });
    }, { threshold: 0.3 });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Enhanced particle float animation
const style = document.createElement('style');
style.textContent += `
    @keyframes particleFloat {
        0% {
            transform: translateY(0) rotate(0deg) scale(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
            transform: scale(1);
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes sectionPulse {
        0% { transform: scale(1); filter: brightness(1); }
        50% { transform: scale(1.01); filter: brightness(1.1); }
        100% { transform: scale(1); filter: brightness(1); }
    }
`;
document.head.appendChild(style);

// Anime-style sparkle effect
function createSparkleEffect(element) {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: var(--neon-pink);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${Math.random() * element.offsetWidth}px;
                top: ${Math.random() * element.offsetHeight}px;
                box-shadow: 0 0 10px var(--neon-pink);
                animation: sparkleAnimation 1s ease-out forwards;
            `;
            
            element.style.position = 'relative';
            element.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1000);
        }, i * 100);
    }
}

// Lightning effect for lightning tournaments
function createLightningEffect(element) {
    const lightning = document.createElement('div');
    lightning.className = 'lightning-bolt';
    lightning.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(45deg, transparent, var(--lightning-color), transparent);
        opacity: 0;
        pointer-events: none;
        z-index: 10;
        animation: lightningFlash 0.3s ease-out;
    `;
    
    element.style.position = 'relative';
    element.appendChild(lightning);
    
    setTimeout(() => {
        if (lightning.parentNode) {
            lightning.parentNode.removeChild(lightning);
        }
    }, 300);
}

// Real-time event status updates
function initEventStatusUpdates() {
    const now = new Date();
    const currentTime = now.getTime();
    
    // Event schedule in GMT-3
    const events = [
        { date: '2025-10-03', time: '17:00', name: 'Ceremonia de Apertura' },
        { date: '2025-10-03', time: '18:00', name: 'Clash Royale' },
        { date: '2025-10-03', time: '21:00', name: 'Fall Guys' },
        // Add more events as needed
    ];
    
    // Update event statuses
    updateEventStatuses(events);
    
    // Update every minute
    setInterval(() => {
        updateEventStatuses(events);
    }, 60000);
}

function updateEventStatuses(events) {
    const now = new Date();
    const eventItems = document.querySelectorAll('.event-item');
    
    eventItems.forEach((item, index) => {
        const eventTime = item.querySelector('.event-time').textContent;
        const eventName = item.querySelector('.event-name').textContent;
        
        // Add live indicator if event is currently happening
        if (isEventLive(eventTime)) {
            if (!item.querySelector('.live-indicator')) {
                const liveIndicator = document.createElement('span');
                liveIndicator.className = 'live-indicator';
                liveIndicator.innerHTML = '🔴 EN VIVO';
                liveIndicator.style.cssText = `
                    position: absolute;
                    top: 5px;
                    right: 5px;
                    background: var(--live-color);
                    color: white;
                    padding: 2px 8px;
                    border-radius: 10px;
                    font-size: 0.7rem;
                    font-weight: 600;
                    animation: liveBlink 2s infinite;
                    z-index: 10;
                `;
                item.style.position = 'relative';
                item.appendChild(liveIndicator);
            }
        }
    });
}

function isEventLive(eventTime) {
    // This is a simplified check - in a real implementation,
    // you'd compare with actual event dates and durations
    const now = new Date();
    const currentHour = now.getHours();
    const eventHour = parseInt(eventTime.split(':')[0]);
    
    // Assuming events last 2 hours
    return currentHour >= eventHour && currentHour < eventHour + 2;
}

// Initialize event status updates
initEventStatusUpdates();

// Image Modal Functions
function openModal(imageSrc, caption) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    
    modal.style.display = 'block';
    modalImage.src = imageSrc;
    modalCaption.textContent = caption;
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Play cyber sound effect if available
    if (typeof playUISound === 'function') {
        playUISound('modal');
    }
    
    // Show modal achievement
    setTimeout(() => {
        showAchievement('📸 Cronograma Ampliado', 'Visualización mejorada activada');
    }, 300);
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
    
    // Play close sound if available
    if (typeof playUISound === 'function') {
        playUISound('close');
    }
}

// Close modal when clicking outside the image
document.addEventListener('click', function(event) {
    const modal = document.getElementById('imageModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('imageModal');
        if (modal.style.display === 'block') {
            closeModal();
        }
    }
});

// Add click event to modal close button when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
});