document.addEventListener('DOMContentLoaded', () => {

    // Initialize AOS Animation for modern, cool scroll reveals
    AOS.init({
        once: true, // Only animate once when scrolling down
        offset: 50, // Start animation slightly before the element
        duration: 800, // Make animations smooth and slightly longer
        easing: 'ease-out-cubic', // Smooth easing effect
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Basic implementation)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // Optional functionality for mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        const isVisible = navLinks.style.display === 'flex';
        if (isVisible) {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#ffffff';
            navLinks.style.padding = '1rem';
            navLinks.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        }
    });

    // Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });

                // Hide mobile menu on click if open
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }
            }
        });
    });

    // Add parallax effect to background blobs
    const blobs = document.querySelectorAll('.glow-blob');
    if (blobs.length > 0) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY;
            blobs[0].style.transform = `translateY(${scrollPos * 0.2}px)`;
            if (blobs[1]) blobs[1].style.transform = `translateY(${scrollPos * 0.1}px)`;
        });
    }

    // Voice Navigation System
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        const voiceBtn = document.getElementById('voice-nav-btn');
        const voiceIcon = voiceBtn.querySelector('i');
        const tooltip = voiceBtn.querySelector('.voice-tooltip');

        let isListening = false;

        // Command to Section Mapping
        const commands = {
            'home': '#hero',
            'top': '#hero',
            'startups': '#startups',
            'explore': '#startups',
            'investors': '#investors',
            'about': '#about',
            'apply': '#apply',
            'how it works': '#how-it-works',
            'process': '#how-it-works',
            'who can apply': '#who-can-apply',
            'categories': '#who-can-apply',
            'partner': '#partner'
        };

        voiceBtn.addEventListener('click', () => {
            if (isListening) {
                recognition.stop();
            } else {
                recognition.start();
            }
        });

        recognition.onstart = () => {
            isListening = true;
            voiceBtn.classList.add('listening');
            voiceIcon.classList.remove('ri-mic-line');
            voiceIcon.classList.add('ri-mic-fill');
            tooltip.textContent = "Listening...";
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.toLowerCase().trim();
            console.log("Heard: " + transcript);

            // Simple fuzzy match pattern
            let found = false;
            for (const [key, sectionId] of Object.entries(commands)) {
                if (transcript.includes(key)) {
                    const targetElement = document.querySelector(sectionId);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                        found = true;
                        showToast(`Navigating to ${key}...`);
                        break;
                    }
                }
            }

            if (!found) {
                showToast(`Sorry, couldn't find section: "${transcript}"`);
            }
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error", event.error);
            isListening = false;
            voiceBtn.classList.remove('listening');
            voiceIcon.classList.remove('ri-mic-fill');
            voiceIcon.classList.add('ri-mic-line');
            tooltip.textContent = "Say \"Go to [Section]\"";
            showToast("Microphone access denied or error occurred.");
        };

        recognition.onend = () => {
            isListening = false;
            voiceBtn.classList.remove('listening');
            voiceIcon.classList.remove('ri-mic-fill');
            voiceIcon.classList.add('ri-mic-line');
            tooltip.textContent = "Say \"Go to [Section]\"";
        };

        // Toast notification utility
        function showToast(message) {
            let toast = document.getElementById('voice-toast');
            if (!toast) {
                toast = document.createElement('div');
                toast.id = 'voice-toast';
                toast.style.position = 'fixed';
                toast.style.bottom = '90px';
                toast.style.right = '2rem';
                toast.style.background = '#1f2937';
                toast.style.color = 'white';
                toast.style.padding = '10px 20px';
                toast.style.borderRadius = '8px';
                toast.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
                toast.style.zIndex = '9999';
                toast.style.transition = 'opacity 0.3s ease';
                document.body.appendChild(toast);
            }
            toast.textContent = message;
            toast.style.opacity = '1';

            setTimeout(() => {
                toast.style.opacity = '0';
            }, 3000);
        }
    } else {
        console.warn("Speech Recognition API is not supported in this browser.");
        const voiceBtn = document.getElementById('voice-nav-btn');
        if (voiceBtn) voiceBtn.style.display = 'none';
    }
});
