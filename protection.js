// Anti-Duplicate Page Protection System
(function() {
    'use strict';
    
    // Konfigurasi
    const CONFIG = {
        maxInstances: 1, // Maksimal 1 instance halaman
        checkInterval: 1000, // Check setiap 1 detik
        storageKey: 'page_instance_tracker',
        timeoutDuration: 5000, // 5 detik timeout
        redirectUrl: 'about:blank' // Redirect ke halaman kosong
    };

    // Generate unique page ID
    const PAGE_ID = generateUniqueId();
    const DOMAIN_HASH = btoa(window.location.hostname).replace(/[^a-zA-Z0-9]/g, '');
    
    // Storage keys
    const INSTANCE_KEY = `${CONFIG.storageKey}_${DOMAIN_HASH}`;
    const TIMESTAMP_KEY = `${INSTANCE_KEY}_timestamp`;
    const ACTIVE_KEY = `${INSTANCE_KEY}_active`;

    // Anti-copy protection
    function initAntiCopy() {
        // Disable right click
        document.addEventListener('contextmenu', e => e.preventDefault());
        
        // Disable text selection
        document.addEventListener('selectstart', e => e.preventDefault());
        
        // Disable drag
        document.addEventListener('dragstart', e => e.preventDefault());
        
        // Disable keyboard shortcuts
        document.addEventListener('keydown', function(e) {
            // Disable F12, Ctrl+Shift+I, Ctrl+U, Ctrl+S, Ctrl+A, Ctrl+C, Ctrl+V
            if (e.keyCode === 123 || 
                (e.ctrlKey && e.shiftKey && e.keyCode === 73) ||
                (e.ctrlKey && e.keyCode === 85) ||
                (e.ctrlKey && e.keyCode === 83) ||
                (e.ctrlKey && e.keyCode === 65) ||
                (e.ctrlKey && e.keyCode === 67) ||
                (e.ctrlKey && e.keyCode === 86)) {
                e.preventDefault();
                return false;
            }
        });

        // CSS protection
        const style = document.createElement('style');
        style.textContent = `
            *      <style>
      @import url("https://fonts.googleapis.com/css?family=Raleway:900&display=swap");
    :root{--accent-color:#1130a5;--base-color:#09f701}
    .hamburg{position:fixed;width:40px;height:auto;padding:.6rem;background: linear-gradient(#0600ff, #070067);border-radius:10px;z-index:80;box-shadow:0 0 12px 1px #03181b}
    .ard-sosmed{display:block;cursor:pointer;position:fixed;bottom:12%;left:10px;font-family:"Times New Roman",sans-serif;z-index:79}
    .ard-sosmed ul{margin:0;padding:0}
    .ard-sosmed ul li{position:absolute;text-decoration:none;list-style:none;transform:translate(0,0) rotate(360deg);transition:all .5s ease;opacity:0}
    .ard-sosmed.open ul li:nth-child(1){transform:translateY(-65px);transition-delay:.20s;opacity:1}
    .ard-sosmed.open ul li:nth-child(2){transform:translate(0px,-130px);transition-delay:.16s;opacity:1}
    .ard-sosmed.open ul li:nth-child(3){transform:translate(0px,-195px);transition-delay:.12s;opacity:1}
    .ard-sosmed.open ul li:nth-child(4){transform:translate(0px,-260px);transition-delay:.12s;opacity:1}
    .ard-sosmed ul li a img{width:100%;height:auto}
    .ard-sosmed ul li a{display:flex;width:55px;height:55px;border:solid 2px #0022ff;border-radius:10px;justify-content:center;align-items:center;background-color:#03181b}
    .bar1,.bar2,.bar3,.bar4{width:80%;height:5px;background-color:#ffffff;margin:6px auto;transition:.4s;position:relative;transform:translateY(-1px)}
    .open .bar1{transform:translate(0,10px) rotate(-225deg)}
    .open .bar2{opacity:0;transform:translate(0,-6px) rotate(-225deg)}
    .open .bar3{transform:translate(0,-12px) rotate(-315deg)}
    .open .bar4{transform:translate(0,-12px) rotate(-315deg)}
    .ard-sosmed ul li div{position:absolute;transition:all .3s ease;opacity:0;scale:.1;font-family:"Times New Roman",sans-serif;font-size:large;background:#03181b;color:#ffffff;text-align:center;text-wrap:nowrap;border:1px solid #0022ff;padding:5px;border-radius:10px}
    .ard-sosmed ul li:hover div{opacity:1;scale:1}
    .ard-sosmed ul li:nth-child(1) div{transform:translateY(-130px)}
    .ard-sosmed ul li:nth-child(1):hover div{transform:translate(70px,-40px)}
    .ard-sosmed ul li:nth-child(2) div{transform:translateY(-130px)}
    .ard-sosmed ul li:nth-child(2):hover div{transform:translate(70px,-40px)}
    .ard-sosmed ul li:nth-child(3) div{transform:translateY(-130px)}
    .ard-sosmed ul li:nth-child(3):hover div{transform:translate(70px,-40px)}
    .ard-sosmed ul li:nth-child(4) div{transform:translateY(-130px)}
    .ard-sosmed ul li:nth-child(4):hover div{transform:translate(70px,-40px)}
    .attention{
        position:relative;
        -webkit-clip-path:polygon(0% 0,100% 0,100% 75%,49% 75%,22% 100%,22% 75%,0% 75%);
        clip-path:polygon(0% 0,100% 0,100% 75%,49% 75%,22% 100%,22% 75%,0% 75%);
        width:65px;
        text-wrap:nowrap;
        height:30px;
        margin-bottom:5px;
        left:30px;
        background-color: #0022ff;
        cursor:default;
        color:#ffffff;
        display:flex;
        justify-content:center;
        align-items:center;
        padding-bottom:5px;
        opacity:0
    }
    .whore{animation:flicker .6s infinite;&:hover{animation-duration:10s}}
    @keyframes flicker{0%{opacity:1}50%{opacity:0}100%{opacity:1}}
    @media screen and (max-width:600px){.ard-sosmed{bottom:115px;left:6px}}
     </style>
        `;
        document.head.appendChild(style);
    }

    // Generate unique ID
    function generateUniqueId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Check if page is already open
    function checkDuplicateInstance() {
        try {
            const now = Date.now();
            const storedData = localStorage.getItem(INSTANCE_KEY);
            const storedTimestamp = localStorage.getItem(TIMESTAMP_KEY);
            const activeStatus = localStorage.getItem(ACTIVE_KEY);

            if (storedData && storedData !== PAGE_ID) {
                const timeDiff = now - parseInt(storedTimestamp || '0');
                
                // Jika ada instance lain yang masih aktif dalam 5 detik terakhir
                if (timeDiff < CONFIG.timeoutDuration && activeStatus === 'true') {
                    return true;
                }
            }

            // Update storage dengan instance saat ini
            localStorage.setItem(INSTANCE_KEY, PAGE_ID);
            localStorage.setItem(TIMESTAMP_KEY, now.toString());
            localStorage.setItem(ACTIVE_KEY, 'true');
            
            return false;
        } catch (e) {
            // Fallback jika localStorage tidak tersedia
            return false;
        }
    }

    // Force close duplicate page
    function closeDuplicatePage() {
        // Hapus konten halaman
        document.body.innerHTML = `

     <style>
      @import url("https://fonts.googleapis.com/css?family=Raleway:900&display=swap");
    :root{--accent-color:#1130a5;--base-color:#09f701}
    .hamburg{position:fixed;width:40px;height:auto;padding:.6rem;background: linear-gradient(#0600ff, #070067);border-radius:10px;z-index:80;box-shadow:0 0 12px 1px #03181b}
    .ard-sosmed{display:block;cursor:pointer;position:fixed;bottom:12%;left:10px;font-family:"Times New Roman",sans-serif;z-index:79}
    .ard-sosmed ul{margin:0;padding:0}
    .ard-sosmed ul li{position:absolute;text-decoration:none;list-style:none;transform:translate(0,0) rotate(360deg);transition:all .5s ease;opacity:0}
    .ard-sosmed.open ul li:nth-child(1){transform:translateY(-65px);transition-delay:.20s;opacity:1}
    .ard-sosmed.open ul li:nth-child(2){transform:translate(0px,-130px);transition-delay:.16s;opacity:1}
    .ard-sosmed.open ul li:nth-child(3){transform:translate(0px,-195px);transition-delay:.12s;opacity:1}
    .ard-sosmed.open ul li:nth-child(4){transform:translate(0px,-260px);transition-delay:.12s;opacity:1}
    .ard-sosmed ul li a img{width:100%;height:auto}
    .ard-sosmed ul li a{display:flex;width:55px;height:55px;border:solid 2px #0022ff;border-radius:10px;justify-content:center;align-items:center;background-color:#03181b}
    .bar1,.bar2,.bar3,.bar4{width:80%;height:5px;background-color:#ffffff;margin:6px auto;transition:.4s;position:relative;transform:translateY(-1px)}
    .open .bar1{transform:translate(0,10px) rotate(-225deg)}
    .open .bar2{opacity:0;transform:translate(0,-6px) rotate(-225deg)}
    .open .bar3{transform:translate(0,-12px) rotate(-315deg)}
    .open .bar4{transform:translate(0,-12px) rotate(-315deg)}
    .ard-sosmed ul li div{position:absolute;transition:all .3s ease;opacity:0;scale:.1;font-family:"Times New Roman",sans-serif;font-size:large;background:#03181b;color:#ffffff;text-align:center;text-wrap:nowrap;border:1px solid #0022ff;padding:5px;border-radius:10px}
    .ard-sosmed ul li:hover div{opacity:1;scale:1}
    .ard-sosmed ul li:nth-child(1) div{transform:translateY(-130px)}
    .ard-sosmed ul li:nth-child(1):hover div{transform:translate(70px,-40px)}
    .ard-sosmed ul li:nth-child(2) div{transform:translateY(-130px)}
    .ard-sosmed ul li:nth-child(2):hover div{transform:translate(70px,-40px)}
    .ard-sosmed ul li:nth-child(3) div{transform:translateY(-130px)}
    .ard-sosmed ul li:nth-child(3):hover div{transform:translate(70px,-40px)}
    .ard-sosmed ul li:nth-child(4) div{transform:translateY(-130px)}
    .ard-sosmed ul li:nth-child(4):hover div{transform:translate(70px,-40px)}
    .attention{
        position:relative;
        -webkit-clip-path:polygon(0% 0,100% 0,100% 75%,49% 75%,22% 100%,22% 75%,0% 75%);
        clip-path:polygon(0% 0,100% 0,100% 75%,49% 75%,22% 100%,22% 75%,0% 75%);
        width:65px;
        text-wrap:nowrap;
        height:30px;
        margin-bottom:5px;
        left:30px;
        background-color: #0022ff;
        cursor:default;
        color:#ffffff;
        display:flex;
        justify-content:center;
        align-items:center;
        padding-bottom:5px;
        opacity:0
    }
    .whore{animation:flicker .6s infinite;&:hover{animation-duration:10s}}
    @keyframes flicker{0%{opacity:1}50%{opacity:0}100%{opacity:1}}
    @media screen and (max-width:600px){.ard-sosmed{bottom:115px;left:6px}}
     </style>
        `;

        // Coba tutup tab setelah 3 detik
        setTimeout(() => {
            try {
                window.close();
            } catch (e) {
                // Jika tidak bisa tutup, redirect ke halaman kosong
                window.location.href = CONFIG.redirectUrl;
            }
        }, 3000);

        // Stop semua script lainnya
        throw new Error('Duplicate page detected - execution stopped');
    }

    // Monitor page activity
    function startMonitoring() {
        setInterval(() => {
            try {
                const now = Date.now();
                localStorage.setItem(TIMESTAMP_KEY, now.toString());
                localStorage.setItem(ACTIVE_KEY, 'true');

                // Check jika ada instance lain yang lebih baru
                const currentInstance = localStorage.getItem(INSTANCE_KEY);
                if (currentInstance && currentInstance !== PAGE_ID) {
                    closeDuplicatePage();
                }
            } catch (e) {
                console.warn('Monitoring error:', e);
            }
        }, CONFIG.checkInterval);
    }

    // Cleanup saat halaman ditutup
    function setupCleanup() {
        const cleanup = () => {
            try {
                const currentInstance = localStorage.getItem(INSTANCE_KEY);
                if (currentInstance === PAGE_ID) {
                    localStorage.removeItem(INSTANCE_KEY);
                    localStorage.removeItem(TIMESTAMP_KEY);
                    localStorage.removeItem(ACTIVE_KEY);
                }
            } catch (e) {
                console.warn('Cleanup error:', e);
            }
        };

        window.addEventListener('beforeunload', cleanup);
        window.addEventListener('unload', cleanup);
        
        // Cleanup saat tab tidak aktif terlalu lama
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                setTimeout(() => {
                    if (document.hidden) {
                        localStorage.setItem(ACTIVE_KEY, 'false');
                    }
                }, CONFIG.timeoutDuration);
            } else {
                localStorage.setItem(ACTIVE_KEY, 'true');
            }
        });
    }

    // Anti-debugging
    function initAntiDebug() {
        // Detect DevTools
        let devtools = {
            open: false,
            orientation: null
        };

        const threshold = 160;

        setInterval(() => {
            if (window.outerHeight - window.innerHeight > threshold || 
                window.outerWidth - window.innerWidth > threshold) {
                if (!devtools.open) {
                    devtools.open = true;
                    console.clear();
                    document.body.innerHTML = '<h1>Developer Tools Detected!</h1>';
                }
            } else {
                devtools.open = false;
            }
        }, 500);

        // Anti-console
        const originalLog = console.log;
        console.log = function() {
            return false;
        };
    }

    // Domain verification
    function verifyDomain() {
        const allowedDomains = []; // Kosongkan untuk allow semua domain
        
        if (allowedDomains.length > 0) {
            const currentDomain = window.location.hostname;
            if (!allowedDomains.includes(currentDomain)) {
                document.body.innerHTML = '<h1>Unauthorized Domain</h1>';
                return false;
            }
        }
        return true;
    }

    // Initialize protection system
    function init() {
        try {
            // Verify domain first
            if (!verifyDomain()) {
                return;
            }

            // Check for duplicate instances
            if (checkDuplicateInstance()) {
                closeDuplicatePage();
                return;
            }

            // Initialize all protections
            initAntiCopy();
            initAntiDebug();
            setupCleanup();
            startMonitoring();

            console.log('🛡️ Page protection system activated');
            
        } catch (error) {
            console.error('Protection system error:', error);
        }
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Prevent script tampering
    Object.freeze(CONFIG);
    
})();

// Additional protection - prevent script injection
(function() {
    const originalCreateElement = document.createElement;
    document.createElement = function(tagName) {
        const element = originalCreateElement.call(this, tagName);
        if (tagName.toLowerCase() === 'script') {
            console.warn('Script injection attempt blocked');
            return document.createTextNode('');
        }
        return element;
    };
})();
