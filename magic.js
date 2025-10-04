// 🔮 MAGIC PROTECTION SYSTEM - ULTRA SECURE 🔮
(function() {
    'use strict';
    
    // 🛡️ MAGIC CONSTANTS
    const MAGIC = {
        SEAL: btoa(Date.now() + Math.random()).slice(0, 16),
        DOMAIN_LOCK: btoa(location.hostname + navigator.userAgent).slice(0, 32),
        INSTANCE_LIMIT: 1,
        HEARTBEAT: 500,
        DEATH_TIMER: 2000
    };

    // 🔐 QUANTUM ENCRYPTION
    const quantum = {
        encode: (str) => btoa(encodeURIComponent(str)).split('').reverse().join(''),
        decode: (str) => decodeURIComponent(atob(str.split('').reverse().join(''))),
        hash: (str) => {
            let hash = 0;
            for (let i = 0; i < str.length; i++) {
                const char = str.charCodeAt(i);
                hash = ((hash << 5) - hash) + char;
                hash = hash & hash;
            }
            return Math.abs(hash).toString(36);
        }
    };

    // 🌟 MAGIC INSTANCE TRACKER
    const MAGIC_KEY = `🔮_${quantum.hash(location.hostname)}_SEAL`;
    const SOUL_ID = quantum.encode(Date.now() + '_' + Math.random());
    
    // 💀 DEATH SPELL - INSTANT PAGE KILL
    const castDeathSpell = (reason = 'DUPLICATE_SOUL_DETECTED') => {
        // Immediate DOM destruction
        document.documentElement.innerHTML = '';
        
        // Create death screen
        const deathScreen = document.createElement('div');
        deathScreen.innerHTML = `
            <style>
                * { margin:0; padding:0; box-sizing:border-box; }
                .death-realm {
                    position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
                    background: linear-gradient(45deg, #000, #1a0000, #000);
                    display: flex; align-items: center; justify-content: center;
                    font-family: 'Courier New', monospace; color: #ff0000;
                    z-index: 999999999; animation: pulse 1s infinite;
                }
                @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
                .skull { font-size: 5rem; margin-bottom: 1rem; animation: shake 0.5s infinite; }
                @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
                .message { text-align: center; font-size: 1.2rem; text-shadow: 0 0 10px #ff0000; }
            </style>
            <div class="death-realm">
                <div>
                    <div class="skull">💀☠️💀</div>
                    <div class="message">
                        <h1>⚡ MAGIC PROTECTION ACTIVATED ⚡</h1>
                        <p>Reason: ${reason}</p>
                        <p>🔮 Only ONE soul per realm allowed 🔮</p>
                        <p>💀 This instance will be terminated 💀</p>
                        <div id="countdown">3</div>
                    </div>
                </div>
            </div>
        `;
        
        document.documentElement.appendChild(deathScreen);
        
        // Countdown to death
        let count = 3;
        const countdown = setInterval(() => {
            count--;
            const countEl = document.getElementById('countdown');
            if (countEl) countEl.textContent = count;
            
            if (count <= 0) {
                clearInterval(countdown);
                executeTermination();
            }
        }, 1000);
    };

    // ⚡ TERMINATION SEQUENCE
    const executeTermination = () => {
        // Multiple termination methods
        try { window.close(); } catch(e) {}
        try { location.href = 'about:blank'; } catch(e) {}
        try { location.replace('data:text/html,<h1>TERMINATED</h1>'); } catch(e) {}
        try { history.go(-999); } catch(e) {}
        
        // Nuclear option - infinite loop to freeze tab
        while(true) {
            document.documentElement.innerHTML = '💀 TERMINATED 💀';
        }
    };

    // 🔍 SOUL DETECTOR - Check for duplicate instances
    const detectDuplicateSoul = () => {
        try {
            const existingSoul = localStorage.getItem(MAGIC_KEY);
            const soulTimestamp = localStorage.getItem(MAGIC_KEY + '_TIME');
            const currentTime = Date.now();
            
            if (existingSoul && existingSoul !== SOUL_ID) {
                const timeDiff = currentTime - parseInt(soulTimestamp || '0');
                
                // If another soul exists and is recent (within 3 seconds)
                if (timeDiff < 3000) {
                    return true;
                }
            }
            
            // Register this soul
            localStorage.setItem(MAGIC_KEY, SOUL_ID);
            localStorage.setItem(MAGIC_KEY + '_TIME', currentTime.toString());
            return false;
            
        } catch(e) {
            // Fallback - use sessionStorage
            try {
                if (sessionStorage.getItem(MAGIC_KEY) && sessionStorage.getItem(MAGIC_KEY) !== SOUL_ID) {
                    return true;
                }
                sessionStorage.setItem(MAGIC_KEY, SOUL_ID);
            } catch(e2) {}
            return false;
        }
    };

    // 🛡️ ANTI-COPY MAGIC SHIELD
    const castAntiCopyShield = () => {
        // Disable all user interactions
        const events = ['contextmenu', 'selectstart', 'dragstart', 'copy', 'cut', 'paste', 'print'];
        events.forEach(event => {
            document.addEventListener(event, e => {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }, { capture: true, passive: false });
        });

        // Magic CSS injection
        const magicCSS = document.createElement('style');
        magicCSS.textContent = `
            * {
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
                user-select: none !important;
                -webkit-touch-callout: none !important;
                -webkit-tap-highlight-color: transparent !important;
                pointer-events: auto !important;
            }
            body { 
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
            img, video, audio { 
                -webkit-user-drag: none !important;
                -khtml-user-drag: none !important;
                -moz-user-drag: none !important;
                -o-user-drag: none !important;
                user-drag: none !important;
            }
        `;
        magicCSS.id = 'magic-protection';
        document.head.appendChild(magicCSS);

        // Keyboard magic protection
        document.addEventListener('keydown', function(e) {
            const forbidden = [
                123, // F12
                [17, 85], // Ctrl+U
                [17, 83], // Ctrl+S  
                [17, 65], // Ctrl+A
                [17, 67], // Ctrl+C
                [17, 86], // Ctrl+V
                [17, 88], // Ctrl+X
                [17, 80], // Ctrl+P
                [17, 16, 73], // Ctrl+Shift+I
                [17, 16, 74], // Ctrl+Shift+J
                [17, 16, 67], // Ctrl+Shift+C
            ];
            
            const pressed = [e.ctrlKey && 17, e.shiftKey && 16, e.keyCode].filter(Boolean);
            
            if (forbidden.some(combo => 
                Array.isArray(combo) ? combo.every(key => pressed.includes(key)) : pressed.includes(combo)
            )) {
                e.preventDefault();
                e.stopPropagation();
                castDeathSpell('FORBIDDEN_KEY_DETECTED');
                return false;
            }
        }, { capture: true });
    };

    // 🔮 DEVTOOLS DETECTION MAGIC
    const castDevToolsDetection = () => {
        let devToolsOpen = false;
        
        // Method 1: Size detection
        const detectBySize = () => {
            const threshold = 160;
            return (window.outerHeight - window.innerHeight > threshold) || 
                   (window.outerWidth - window.innerWidth > threshold);
        };

        // Method 2: Console detection
        const detectByConsole = () => {
            let start = performance.now();
            debugger;
            let end = performance.now();
            return (end - start) > 100;
        };

        // Method 3: toString detection
        let element = new Image();
        Object.defineProperty(element, 'id', {
            get: function() {
                devToolsOpen = true;
                castDeathSpell('DEVTOOLS_DETECTED');
            }
        });

        // Continuous monitoring
        setInterval(() => {
            if (detectBySize() || detectByConsole()) {
                if (!devToolsOpen) {
                    devToolsOpen = true;
                    castDeathSpell('DEVTOOLS_DETECTED');
                }
            }
            console.log(element);
            console.clear();
        }, 1000);
    };

    // 💫 HEARTBEAT MONITOR
    const startHeartbeat = () => {
        setInterval(() => {
            try {
                // Update soul timestamp
                localStorage.setItem(MAGIC_KEY + '_TIME', Date.now().toString());
                
                // Check if our soul is still the active one
                const currentSoul = localStorage.getItem(MAGIC_KEY);
                if (currentSoul !== SOUL_ID) {
                    castDeathSpell('SOUL_REPLACED');
                }
                
                // Verify DOM integrity
                if (!document.getElementById('magic-protection')) {
                    castAntiCopyShield();
                }
                
            } catch(e) {
                castDeathSpell('HEARTBEAT_FAILED');
            }
        }, MAGIC.HEARTBEAT);
    };

    // 🧹 CLEANUP MAGIC
    const setupCleanupMagic = () => {
        const cleanup = () => {
            try {
                const currentSoul = localStorage.getItem(MAGIC_KEY);
                if (currentSoul === SOUL_ID) {
                    localStorage.removeItem(MAGIC_KEY);
                    localStorage.removeItem(MAGIC_KEY + '_TIME');
                }
            } catch(e) {}
        };

        ['beforeunload', 'unload', 'pagehide'].forEach(event => {
            window.addEventListener(event, cleanup, { capture: true });
        });

        // Visibility change magic
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                setTimeout(() => {
                    if (document.hidden) {
                        cleanup();
                    }
                }, 5000);
            }
        });
    };

    // 🌟 MASTER SPELL - Initialize all magic
    const castMasterSpell = () => {
        try {
            // Immediate duplicate check
            if (detectDuplicateSoul()) {
                castDeathSpell('DUPLICATE_SOUL_DETECTED');
                return;
            }

            // Cast all protection spells
            castAntiCopyShield();
            castDevToolsDetection();
            setupCleanupMagic();
            startHeartbeat();

            // Hide our magic from console
            console.log = () => {};
            console.warn = () => {};
            console.error = () => {};

            // Final seal
            Object.freeze(MAGIC);
            
        } catch(error) {
            castDeathSpell('MAGIC_INITIALIZATION_FAILED');
        }
    };

    // 🚀 INSTANT ACTIVATION
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', castMasterSpell);
    } else {
        castMasterSpell();
    }

    // 🔒 PREVENT TAMPERING
    Object.defineProperty(window, 'MAGIC', { value: null, writable: false });
    
})();

// 🛡️ ADDITIONAL LAYER - Script injection protection
(() => {
    const originalMethods = {
        createElement: document.createElement,
        appendChild: Element.prototype.appendChild,
        insertBefore: Element.prototype.insertBefore
    };

    document.createElement = function(tag) {
        const element = originalMethods.createElement.call(this, tag);
        if (tag.toLowerCase() === 'script') {
            element.src = 'data:text/javascript,//BLOCKED';
            element.textContent = '//BLOCKED BY MAGIC';
        }
        return element;
    };
})();

// 🔮 FINAL MAGIC SEAL
console.log('%c🔮 MAGIC PROTECTION ACTIVE 🔮', 'color: #ff0000; font-size: 20px; font-weight: bold;');
