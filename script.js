// wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Navigation Hamburger Toggle (Mobile) ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');

        // Burger animation
        hamburger.classList.toggle('toggle');

        // Animate links fade in
        links.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('toggle');
        });
    });


    // --- 2. Scroll Animations (Intersection Observer) ---
    const appearOptions = {
        threshold: 0.2, // Trigger when 20% of item is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function (entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    const faders = document.querySelectorAll('.fade-in-up');
    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });


    // --- 3. Leaflet Map Integration ---
    // Coordinates for Dublin locations based on addresses
    const locations = [
        { name: "Temple Bar", lat: 53.34580, lng: -6.26310, address: "9 Wellington Quay" },
        { name: "The Liberties", lat: 53.34330, lng: -6.27760, address: "61 Thomas St" },
        { name: "Swords", lat: 53.45570, lng: -6.22060, address: "27 North St" }
    ];

    // Initialize map centered roughly between the city points
    const map = L.map('map', { attributionControl: false, zoomControl: false }).setView([53.38, -6.25], 11);

    // Add dark theme tiles (CartoDB Dark Matter)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);

    // Custom Cyan Icon style
    const cyanIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#00f7ff" width="36px" height="36px"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -38]
    });

    // Add markers
    locations.forEach(loc => {
        L.marker([loc.lat, loc.lng], { icon: cyanIcon })
            .addTo(map)
            .bindPopup(`<b>Hyper Goat ${loc.name}</b><br>${loc.address}`);
    });

});