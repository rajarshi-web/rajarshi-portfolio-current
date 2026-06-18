// Register standard GSAP layout engine extensions
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    initToggleNavigation();
    initHeroIntroEngine();
    initLaptopShatterEngine();
    initPortfolioParallaxEngine();       // Engages the new 3D glass tilt cards
    initAmbientBackgroundScrollEngine(); // Triggers the spin canvas logic
});

/**
 * 1. SIDE OVERLAY NAVIGATION MENU TOGGLE SYSTEM
 */
function initToggleNavigation() {
    const toggleBtn = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link-item");

    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener("click", () => {
            // Toggles state mappings for the structural cross transformation
            toggleBtn.classList.toggle("active");
            navMenu.classList.toggle("open");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                toggleBtn.classList.remove("active");
                navMenu.classList.remove("open");
            });
        });
    }
}

/**
 * 2. HERO PHOTO INTRO REVEAL ENGINE
 */
function initHeroIntroEngine() {
    const introTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "+=160%", 
            scrub: 1,
            pin: true,
            anticipatePin: 1
        }
    });

    introTimeline
        .to(".visual-hidden-reveal", {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power1.out"
        })
        .to({}, { duration: 0.4 }) 
        .to(".hero-title, .hero-subtitle", { 
            opacity: 0, 
            y: -30, 
            duration: 0.4 
        })
        .set(".photo-wrapper", { zIndex: 10 })
        .to(".photo-wrapper", {
            scale: 6,
            width: "100vw",
            height: "100vh",
            borderRadius: 0,
            borderWidth: 0,
            duration: 1.4,
            ease: "power2.inOut"
        }, "-=0.1")
        .to("#about", { backgroundColor: "#0F0F11", duration: 0.4 }, "-=0.4");
}

/**
 * 3. 3D LAPTOP DECONSTRUCTION & PROGRESS BAR SCROLL REVEAL
 */
function initLaptopShatterEngine() {
    ScrollTrigger.create({
        trigger: ".skills-section",
        start: "top top",
        end: "bottom bottom",
        pin: ".laptop-container",
        pinSpacing: false
    });

    const breakTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: ".skills-section",
            start: "top top",
            end: "bottom center",
            scrub: 0.5
        }
    });

    // Explicitly forces 3D depth persistence parameters on runtime initialization
    gsap.set(".screen", { transformStyle: "preserve-3d" });

    // Rotates a clean -180deg to perfectly bring the backface panel directly to the front
    breakTimeline.to(".screen", { 
        rotateX: "-180deg", 
        y: -120, 
        z: 100, 
        opacity: 1, 
        scale: 0.85
    })
    .to(".base", { 
        rotateX: "145deg", 
        y: 220, 
        z: -150, 
        opacity: 0.05,
        scale: 0.75
    }, 0);

    // Dynamic Skill Cards Progress Bar Tracker Logic Loop
    const skillCards = document.querySelectorAll(".skill-card");
    
    skillCards.forEach((card) => {
        const fillBar = card.querySelector(".progress-bar-fill");
        const counterText = card.querySelector(".counter-number");
        
        // Safety check to accommodate skill sections with or without bar structures
        if (fillBar && counterText) {
            const targetPercent = parseInt(fillBar.getAttribute("data-progress"), 10);

            // TIMELINE OPTIMIZATION: Increased scrub value for smooth catching deceleration
            const cardTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: card,
                    start: "top 75%",   // Triggers a bit earlier to give the animation more runway space
                    end: "top 25%",    // Extends execution frame window across the viewport
                    scrub: 1.5,        // Catch-up duration in seconds. Creates an elegant gliding delay.
                    toggleActions: "play reverse play reverse"
                }
            });

            // Card fades into frame gracefully
            cardTimeline.fromTo(card, 
                { opacity: 0, y: 60, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.5 }
            )
            // Progressively expands bar fill with a gentle easing curve
            .to(fillBar, {
                width: `${targetPercent}%`,
                ease: "power2.out",    // Switched to power2 for a smoother deceleration tail
                duration: 1.2          // Increased duration within the scrub timeline footprint
            }, "-=0.1")
            // Counts up the integer strings synchronized exactly with the bar fill glide
            .to(counterText, {
                innerText: targetPercent,
                snap: "innerText",     // Keeps numbers rounding as whole integers
                ease: "power2.out",    // Matches the bar easing exactly so numbers and bars don't split pacing
                duration: 1.2
            }, "<");                   // Direct start alignment hook matching the fillBar animation frame
            
        } else {
            // Fallback default tracking for cards without structural gauge components
            gsap.fromTo(card, 
                { opacity: 0, y: 80, scale: 0.9 },
                {
                    opacity: 1, 
                    y: 0,
                    scale: 1,
                    scrollTrigger: {
                        trigger: card,
                        start: "top 75%",
                        end: "top 25%",
                        scrub: 1.5     // Matches fallback inertia pace for structural consistency
                    }
                }
            );
        }
    });
}

/**
 * 4. HIGH-FIDELITY PORTFOLIO GLASS PARALLAX TILT ENGINE
 * Monitors raw cursor coordinate vector feeds inside card bounds to apply real-time 3D rotation matrix transformations
 */
function initPortfolioParallaxEngine() {
    const cards = document.querySelectorAll(".portfolio-card");

    cards.forEach(card => {
        // Track spotlight gradients inside structural box frames
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Set background CSS custom spotlight variables dynamically
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

            // Compute alignment angles relative to standard element origins (-0.5 to 0.5)
            const rotateX = ((y / rect.height) - 0.5) * -15; // Max 15deg pitch rotation tilt 
            const rotateY = ((x / rect.width) - 0.5) * 15;   // Max 15deg yaw rotation tilt

            // Use lightweight GSAP frames for ultra-fluid, hardware-accelerated tracking
            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                transformPerspective: 1000,
                z: 10,
                duration: 0.3,
                ease: "power2.out",
                overwrite: "auto"
            });
        });

        // Softly re-center the elements to flat resting matrices when mouse moves out of frame bounds
        card.addEventListener("mouseleave", () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                z: 0,
                duration: 0.6,
                ease: "power2.out",
                overwrite: "auto"
            });
        });

        // Seamless outbound viewport routing navigation link capture handler
        card.addEventListener("click", () => {
            const targetUrl = card.getAttribute("data-url");
            if (targetUrl) {
                window.open(targetUrl, "_blank", "noopener,noreferrer");
            }
        });
    });
}

/**
 * 5. AMBIENT BACKGROUND LAPTOP SPIN ENGINE
 * Links total document scroll distance directly to continuous SVG rotational angles
 */
function initAmbientBackgroundScrollEngine() {
    gsap.to(".ambient-laptop-svg", {
        rotation: 360, /* Executes full rotation cycle proportional to layout height */
        ease: "none",  /* Linear alignment tracking prevents scroll lag matching */
        scrollTrigger: {
            trigger: "body",       /* Captures continuous page scope */
            start: "top top",
            end: "bottom bottom",
            scrub: 1               /* Smooth tracking catchup behavior */
        }
    });
}