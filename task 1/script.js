/* ==========================================================================
   Aetheria Gallery Core Script
   ========================================================================== */

// Image Database
// Image Database
const IMAGES = [
    {
        id: 1,
        src: 'images/nature_mountains.png',
        title: 'Summit of Serenity',
        category: 'nature',
        description: 'A breathtaking view of golden sunrise rays hitting snow-capped alpine peaks above an ancient pine forest.'
    },
    {
        id: 2,
        src: 'images/nature_lake.png',
        title: 'Emerald Reflection',
        category: 'nature',
        description: 'Serene turquoise waters of an alpine lake mirroring golden autumn trees under a crisp, clean sky.'
    },
    {
        id: 3,
        src: 'images/scifi_city.png',
        title: 'Neo-Neon Metropolis',
        category: 'scifi',
        description: 'Rain-slicked streets reflect flashing cyan and magenta advertisements in this high-altitude cyberpunk cityscape.'
    },
    {
        id: 4,
        src: 'images/scifi_spaceship.png',
        title: 'Aegis Orbital Dock',
        category: 'scifi',
        description: 'An advanced spacecraft preparing for launch in a massive star station docked above a vibrant blue planet.'
    },
    {
        id: 5,
        src: 'images/abstract_glass.png',
        title: 'Orbital Flux',
        category: 'abstract',
        description: 'Vibrant violet and gold glass spheres float elegantly alongside swirling ribbons of metallic fluid.'
    },
    {
        id: 6,
        src: 'images/abstract_wave.png',
        title: 'Chroma Swirl',
        category: 'abstract',
        description: 'A liquid-silk wave of neon blue and warm orange pigments blending together in high-contrast visual harmony.'
    },
    {
        id: 7,
        src: 'images/nature_forest.png',
        title: 'Valley of Whispers',
        category: 'nature',
        description: 'A quiet green valley covered in mist with mountains in the background, showing nature’s peaceful atmosphere.'
    },
    {
        id: 8,
        src: 'images/scifi_cosmos.png',
        title: 'Cosmic Genesis',
        category: 'scifi',
        description: 'Deep cosmic space showing colorful nebulae, cluster stars, and remote stellar systems glowing in the dark.'
    },
    {
        id: 9,
        src: 'images/abstract_swirl.png',
        title: 'Dynamic Fusion',
        category: 'abstract',
        description: 'Sleek, fluid-like curved lines blending and reflecting vivid blue, yellow, and green colors in modern harmony.'
    },
    {
        id: 10,
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80',
        title: 'Sun-Dappled Woodland',
        category: 'nature',
        description: 'Golden sun rays piercing through the tall green canopy of an old redwood forest.'
    },
    {
        id: 11,
        src: 'https://images.unsplash.com/photo-1472214222541-d510753a4907?auto=format&fit=crop&w=800&q=80',
        title: 'Sunset Meadows',
        category: 'nature',
        description: 'A quiet, rolling grassland under a dramatic sky painted in hues of pink, gold, and orange.'
    },
    {
        id: 12,
        src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80',
        title: 'Highland Serenade',
        category: 'nature',
        description: 'Verdant mountain ridges folding into the horizon under a soft, scattered cloud cover.'
    },
    {
        id: 13,
        src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80',
        title: 'Wilderness Valley',
        category: 'nature',
        description: 'An expansive valley floor surrounded by rugged granite cliffs and dotted with wildflowers.'
    },
    {
        id: 14,
        src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80',
        title: 'Forest Pathway',
        category: 'nature',
        description: 'A moss-covered wooden footbridge leading into the heart of a lush, green temperate rainforest.'
    },
    {
        id: 15,
        src: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=800&q=80',
        title: 'Golden Horizon',
        category: 'nature',
        description: 'Waves gently lapping on a sandy shoreline as the morning sun breaks above the ocean.'
    },
    {
        id: 16,
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
        title: 'Tranquil Shoreline',
        category: 'nature',
        description: 'Lush green trees bordering the calm, mirror-like surface of a secluded forest lake.'
    },
    {
        id: 17,
        src: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
        title: 'Endurance Trail',
        category: 'nature',
        description: 'A rocky, narrow mountain path winding upward toward alpine peaks under a blazing blue sky.'
    },
    {
        id: 18,
        src: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
        title: 'Sunlit Canopy',
        category: 'nature',
        description: 'A low-angle view looking up at bright green leaves glowing under bright summer sunlight.'
    },
    {
        id: 19,
        src: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=800&q=80',
        title: 'Ethereal Peaks',
        category: 'nature',
        description: 'Jagged rock mountains rising above a blanket of soft, white morning fog.'
    },
    {
        id: 20,
        src: 'https://images.unsplash.com/photo-1433832597026-a501c6b2156e?auto=format&fit=crop&w=800&q=80',
        title: 'Dreamy Flight',
        category: 'nature',
        description: 'Colorful hot air balloons floating gently over a sunlit valley at dawn.'
    },
    {
        id: 21,
        src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        title: 'Mirror Meadow',
        category: 'nature',
        description: 'A perfect glassy reflection of majestic mountain cliffs in a quiet valley stream.'
    },
    {
        id: 22,
        src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
        title: 'Ancestral Arbor',
        category: 'nature',
        description: 'Beams of golden light filtering down through a massive, centennial forest tree.'
    },
    {
        id: 23,
        src: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80',
        title: 'Orbital Watcher',
        category: 'scifi',
        description: 'A detailed view of a satellite solar array hovering in the thermosphere above Earth.'
    },
    {
        id: 24,
        src: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=800&q=80',
        title: 'Titan Ignition',
        category: 'scifi',
        description: 'A powerful heavy-lift rocket ascending through the clouds, leaving a massive plume of fire.'
    },
    {
        id: 25,
        src: 'https://images.unsplash.com/photo-1481350469618-868df2101478?auto=format&fit=crop&w=800&q=80',
        title: 'Quantum Grid',
        category: 'scifi',
        description: 'Rows of mainframe servers humming with bright cyan and blue fiber optic cabling.'
    },
    {
        id: 26,
        src: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        title: 'Stellar Nursery',
        category: 'scifi',
        description: 'A deep-space view of a colorful star-forming dust nebula in magenta and violet hues.'
    },
    {
        id: 27,
        src: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80',
        title: 'Martian Frontier',
        category: 'scifi',
        description: 'A panoramic view of a dusty red Martian desert valley under a pale butter-yellow sky.'
    },
    {
        id: 28,
        src: 'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?auto=format&fit=crop&w=800&q=80',
        title: 'Galactic Core',
        category: 'scifi',
        description: 'A high-contrast exposure of the Milky Way galaxy arching over a dark desert landscape.'
    },
    {
        id: 29,
        src: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80',
        title: 'Aether Explorer',
        category: 'scifi',
        description: 'An astronaut standing on the surface of an alien moon, gazing at a massive gas giant rising.'
    },
    {
        id: 30,
        src: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80',
        title: 'Supernova Remnant',
        category: 'scifi',
        description: 'A cosmic expanse showing ionized gases and cosmic dust clouds expanding from a dead star.'
    },
    {
        id: 31,
        src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
        title: 'Synaptic Link',
        category: 'scifi',
        description: 'A software engineer wearing a virtual reality headset interacting with glowing holographic code.'
    },
    {
        id: 32,
        src: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=800&q=80',
        title: 'Cyber Stream',
        category: 'scifi',
        description: 'Abstract colorful data lines zooming through a virtual highway at hyper speed.'
    },
    {
        id: 33,
        src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
        title: 'System Override',
        category: 'scifi',
        description: 'Cascades of luminous green digital matrix code flowing down a dark, high-tech screen.'
    },
    {
        id: 34,
        src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80',
        title: 'Linear Construct',
        category: 'abstract',
        description: 'High-contrast monochrome geometric lines crossing to form a futuristic minimalist grid.'
    },
    {
        id: 35,
        src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
        title: 'Cream Silk',
        category: 'abstract',
        description: 'A smooth 3D render of pastel pink and lilac silk waves swirling in absolute calm.'
    },
    {
        id: 36,
        src: 'https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&w=800&q=80',
        title: 'Expressionist Splash',
        category: 'abstract',
        description: 'A vibrant explosion of blue, yellow, and red acrylic paint splattering across a dark canvas.'
    },
    {
        id: 37,
        src: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?auto=format&fit=crop&w=800&q=80',
        title: 'Prism Array',
        category: 'abstract',
        description: 'Geometric glass crystals splitting light beams into sharp, colorful neon reflections.'
    },
    {
        id: 38,
        src: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?auto=format&fit=crop&w=800&q=80',
        title: 'Marble Nebula',
        category: 'abstract',
        description: 'A fluid acrylic art print showing swirls of gold, deep blue, and white marble ink.'
    },
    {
        id: 39,
        src: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=800&q=80',
        title: 'Aura Gradient',
        category: 'abstract',
        description: 'A soft, dreamlike color gradient transitioning smoothly between peach, lavender, and sky blue.'
    },
    {
        id: 40,
        src: 'https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&w=800&q=80',
        title: 'Chromatic Helix',
        category: 'abstract',
        description: 'A 3D fluid rendering of glowing metallic bands swirling together in a helical form.'
    },
    {
        id: 41,
        src: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80',
        title: 'Neon Impulse',
        category: 'abstract',
        description: 'Brilliant pink and cyan light trails dancing dynamically against a pure black background.'
    },
    {
        id: 42,
        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
        title: 'Silicon Pathways',
        category: 'abstract',
        description: 'A macro shot of gold circuit board contacts and trails shimmering under metallic lighting.'
    },
    {
        id: 43,
        src: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=800&q=80',
        title: 'White Crease',
        category: 'abstract',
        description: 'A minimalist abstract texture of clean white paper layered and folded into soft, deep shadows.'
    },
    {
        id: 44,
        src: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80',
        title: 'Geometric Mosaic',
        category: 'abstract',
        description: 'An abstract assembly of sharp 3D triangles and polygons in warm yellow and cool blue tones.'
    },
    {
        id: 45,
        src: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
        title: 'Chaos Lattice',
        category: 'abstract',
        description: 'A chaotic network of glowing white mathematical physics coordinate paths over a dark background.'
    },
    {
        id: 46,
        src: 'https://images.unsplash.com/photo-1502239608882-93b729c6af43?auto=format&fit=crop&w=800&q=80',
        title: 'Golden Dust',
        category: 'abstract',
        description: 'A beautiful atmospheric abstraction of glowing golden particles floating in a dark, empty space.'
    },
    {
        id: 47,
        src: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=800&q=80',
        title: 'Supercluster Core',
        category: 'scifi',
        description: 'A breathtaking high-definition deep space view of a galaxy supercluster shining with billions of stars.'
    },
    {
        id: 48,
        src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
        title: 'Sunken Ridge',
        category: 'nature',
        description: 'Calm water surface mirroring a dramatic yellow sky and rugged distant mountains at dusk.'
    },
    {
        id: 49,
        src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
        title: 'Digital Pangaea',
        category: 'scifi',
        description: 'A bright network of glowing communication grid lines covering the continents of Earth.'
    },
    {
        id: 50,
        src: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
        title: 'Prismatic Flow',
        category: 'abstract',
        description: 'Smooth glass-like waves in a beautiful dynamic render showcasing reflection highlights of cyan and gold.'
    }
];

// App State
let currentFilter = 'all';
let filteredImages = [...IMAGES];
let activeImageIndex = 0;
let touchStartX = 0;
let touchEndX = 0;

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Lightbox DOM Elements
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxLoader = document.getElementById('lightbox-loader');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCategory = document.getElementById('lightbox-category');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');

/* ==========================================================================
   Gallery Render Logic
   ========================================================================== */

// Initialize Gallery
function initGallery() {
    renderCards(IMAGES);
    setupFilters();
    setupLightbox();
    setupTheme();
}

// Generate Card HTML and append it to Grid
function renderCards(imagesToRender) {
    galleryGrid.innerHTML = '';
    
    if (imagesToRender.length === 0) {
        galleryGrid.innerHTML = `
            <div class="no-results">
                <p>No artworks match this category.</p>
            </div>
        `;
        return;
    }

    imagesToRender.forEach((img) => {
        const card = document.createElement('div');
        card.className = 'gallery-card hide'; // Start with hide class for entrance transition
        card.setAttribute('data-id', img.id);
        
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${img.src}" alt="${img.title}" class="card-img" loading="lazy">
                <span class="card-badge">${img.category}</span>
                <div class="card-overlay">
                    <h3 class="card-title">${img.title}</h3>
                    <p class="card-desc">${img.description}</p>
                    <span class="card-btn">
                        View Details
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </span>
                </div>
            </div>
        `;

        // Card Click opens Lightbox
        card.addEventListener('click', () => {
            openLightbox(img.id);
        });

        galleryGrid.appendChild(card);
        
        // Trigger reflow to start fade/scale transition smoothly
        requestAnimationFrame(() => {
            card.classList.remove('hide');
        });
    });
}

/* ==========================================================================
   Category Filtering Logic
   ========================================================================== */

function setupFilters() {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedFilter = e.currentTarget.getAttribute('data-filter');
            if (selectedFilter === currentFilter) return;

            currentFilter = selectedFilter;

            // Update Active Class on Buttons
            filterButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            e.currentTarget.classList.add('active');
            e.currentTarget.setAttribute('aria-selected', 'true');

            // Animate exit of all current cards
            const currentCards = galleryGrid.querySelectorAll('.gallery-card');
            currentCards.forEach(card => card.classList.add('hide'));

            // Wait for exit transition to finish, then filter & render
            setTimeout(() => {
                if (currentFilter === 'all') {
                    filteredImages = [...IMAGES];
                } else {
                    filteredImages = IMAGES.filter(img => img.category === currentFilter);
                }
                renderCards(filteredImages);
            }, 300); // Matches CSS transition time
        });
    });
}

/* ==========================================================================
   Lightbox Navigation & Handling
   ========================================================================== */

function setupLightbox() {
    // Close Lightbox clicks
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close when clicking outside content (on the overlay backdrop)
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Navigation buttons clicks
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(-1);
    });

    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(1);
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        }
    });

    // Swipe Gesture Navigation for Touch Screens
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipeGesture();
    }, { passive: true });
}

function handleSwipeGesture() {
    const swipeThreshold = 50;
    const diffX = touchEndX - touchStartX;
    
    if (Math.abs(diffX) > swipeThreshold) {
        if (diffX < 0) {
            // Swiped Left -> Show Next Image
            navigateLightbox(1);
        } else {
            // Swiped Right -> Show Prev Image
            navigateLightbox(-1);
        }
    }
}

function openLightbox(imageId) {
    // Find index of the image in the current filtered set
    activeImageIndex = filteredImages.findIndex(img => img.id === imageId);
    
    if (activeImageIndex === -1) return;

    // Open lightbox container
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    // Load active image details
    loadLightboxImage();
}

function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Restore background scrolling
    
    // Clear image src to stop load requests
    setTimeout(() => {
        lightboxImg.src = '';
        lightboxImg.classList.remove('loaded');
    }, 300);
}

function loadLightboxImage() {
    const imgData = filteredImages[activeImageIndex];
    if (!imgData) return;

    // Reset image loaded state and show spinner
    lightboxImg.classList.remove('loaded');
    lightboxLoader.style.opacity = '1';
    lightboxLoader.style.pointerEvents = 'auto';

    // Set image path and details
    lightboxImg.src = imgData.src;
    lightboxImg.alt = imgData.title;
    
    lightboxCategory.textContent = imgData.category;
    lightboxTitle.textContent = imgData.title;
    lightboxDesc.textContent = imgData.description;
    
    // Set counter text (e.g. 2 of 6)
    lightboxCounter.textContent = `${activeImageIndex + 1} of ${filteredImages.length}`;

    // Handle loading completion
    lightboxImg.onload = () => {
        lightboxImg.classList.add('loaded');
        lightboxLoader.style.opacity = '0';
        lightboxLoader.style.pointerEvents = 'none';
    };
}

function navigateLightbox(direction) {
    if (filteredImages.length <= 1) return;

    activeImageIndex = (activeImageIndex + direction + filteredImages.length) % filteredImages.length;
    
    // Smooth transition between slides
    lightboxImg.style.transform = 'scale(0.96)';
    lightboxImg.style.opacity = '0';
    
    setTimeout(() => {
        loadLightboxImage();
        lightboxImg.style.transform = '';
        lightboxImg.style.opacity = '';
    }, 150);
}

/* ==========================================================================
   Theme Switching (Dark / Light Mode)
   ========================================================================== */

function setupTheme() {
    // Check saved theme or system preferences
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        htmlElement.setAttribute('data-theme', 'light');
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        let newTheme = 'dark';

        if (currentTheme === 'dark') {
            newTheme = 'light';
        }

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Dynamic Glow Shift on toggle
        animateGlowTransition();
    });
}

// Subtle dynamic motion effect on theme change
function animateGlowTransition() {
    const glow1 = document.getElementById('bg-glow-1');
    const glow2 = document.getElementById('bg-glow-2');
    
    if (glow1 && glow2) {
        glow1.style.transform = 'translate(10vw, 5vh) scale(1.1)';
        glow2.style.transform = 'translate(-10vw, -5vh) scale(1.1)';
        
        setTimeout(() => {
            glow1.style.transform = '';
            glow2.style.transform = '';
        }, 800);
    }
}

// Launch application on content load
document.addEventListener('DOMContentLoaded', initGallery);
