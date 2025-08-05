particlesJS('particles-js', {
    particles: {
        number: { value: 45 }, // Moderate number of particles
        size: { value: 2.5 }, // Slightly larger for visibility
        color: { value: "#00ffff" }, // Cyan color
        opacity: { value: 0.3, random: true }, // Medium opacity with slight variation
        line_linked: { enable: false }, // No connecting lines
        move: { enable: true, speed: 0.4 } // Smooth, slow floating
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: false },
            onclick: { enable: false },
            resize: true
        }
    },
    retina_detect: true
});
