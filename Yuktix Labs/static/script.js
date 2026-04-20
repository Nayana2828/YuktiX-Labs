// static/js/script.js
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetSection = document.querySelector(this.getAttribute('href'));
        
        window.scrollTo({
            top: targetSection.offsetTop - 70,
            behavior: 'smooth'
        });

        // Update active state
        document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
    });
});

gsap.registerPlugin(ScrollTrigger);

// Animate the Hero Text on load
gsap.from(".hero-content h1", {
    duration: 1.2,
    y: 50,
    opacity: 0,
    ease: "power4.out"
});

// Reveal Mission features one by one as you scroll to them
gsap.from(".feature-item", {
    scrollTrigger: {
        trigger: ".mission-grid",
        start: "top 80%", // starts when the grid is 80% down the viewport
    },
    x: -50,
    opacity: 0,
    stagger: 0.2, // delays each item slightly for a "waterfall" effect
    duration: 0.8
});

const counters = document.querySelectorAll('.counter');

const countUp = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = +entry.target.getAttribute('data-target');
            const count = +entry.target.innerText;
            const speed = 200; // lower is faster

            const updateCount = () => {
                const current = +entry.target.innerText;
                if (current < target) {
                    entry.target.innerText = Math.ceil(current + (target / speed));
                    setTimeout(updateCount, 10);
                } else {
                    entry.target.innerText = target + "+";
                }
            };
            updateCount();
            observer.unobserve(entry.target); // Only animate once
        }
    });
};

const observer = new IntersectionObserver(countUp, { threshold: 1.0 });
counters.forEach(c => observer.observe(c));

const dot = document.createElement("div");
dot.classList.add("cursor-dot");
document.body.appendChild(dot);

window.addEventListener("mousemove", (e) => {
    gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
    });
});