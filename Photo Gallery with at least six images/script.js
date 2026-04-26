// Photo Gallery JavaScript - Enhanced Version

class PhotoGallery {
    constructor() {
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.favorites = JSON.parse(localStorage.getItem('galleryFavorites')) || [];
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.slideShowInterval = null;
        this.isSlideShowActive = false;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.restoreFavorites();
        this.loadDarkMode();
        this.updateStats();
    }

    setupEventListeners() {
        // Help button
        document.getElementById('helpBtn').addEventListener('click', () => this.showHelp());

        // Dark mode toggle
        document.getElementById('darkModeToggle').addEventListener('click', () => this.toggleDarkMode());

        // Slideshow button
        document.getElementById('slideshowBtn').addEventListener('click', () => this.toggleSlideshow());

        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => this.handleSearch(e));

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e));
        });

        // Gallery items
        this.galleryItems.forEach((item, index) => {
            item.addEventListener('click', (e) => {
                if (e.target.closest('.favorite-btn')) return;
                this.openLightbox(index);
            });

            // Favorite button
            const favoriteBtn = item.querySelector('.favorite-btn');
            favoriteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleFavorite(index, item);
            });

            // Keyboard accessibility
            item.setAttribute('role', 'button');
            item.setAttribute('tabindex', '0');
            item.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    this.openLightbox(index);
                }
            });

            // Add loading class initially
            item.classList.add('loading');
            const img = item.querySelector('img');
            img.addEventListener('load', () => {
                item.classList.remove('loading');
            });
        });

        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('galleryDarkMode', document.body.classList.contains('dark-mode'));
        
        const btn = document.getElementById('darkModeToggle');
        btn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    }

    loadDarkMode() {
        const isDarkMode = localStorage.getItem('galleryDarkMode') === 'true';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            document.getElementById('darkModeToggle').textContent = '☀️';
        }
    }

    handleSearch(e) {
        this.searchTerm = e.target.value.toLowerCase();
        this.filterGallery();
    }

    handleFilter(e) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        this.currentFilter = e.target.dataset.filter;
        this.filterGallery();
    }

    filterGallery() {
        let visibleCount = 0;

        this.galleryItems.forEach(item => {
            const category = item.dataset.category;
            const title = item.dataset.title.toLowerCase();
            const description = item.dataset.description.toLowerCase();

            const matchesFilter = this.currentFilter === 'all' || category === this.currentFilter;
            const matchesSearch = title.includes(this.searchTerm) || description.includes(this.searchTerm);

            if (matchesFilter && matchesSearch) {
                item.classList.remove('hidden');
                visibleCount++;
            } else {
                item.classList.add('hidden');
            }
        });

        document.getElementById('imagesShown').textContent = `Images: ${visibleCount}/${this.galleryItems.length}`;
    }

    toggleFavorite(index, item) {
        const title = item.dataset.title;
        const img = item.querySelector('img').src;

        if (this.favorites.some(fav => fav.title === title)) {
            this.favorites = this.favorites.filter(fav => fav.title !== title);
            item.querySelector('.favorite-btn').classList.remove('liked');
        } else {
            this.favorites.push({ title, img });
            item.querySelector('.favorite-btn').classList.add('liked');
        }

        localStorage.setItem('galleryFavorites', JSON.stringify(this.favorites));
        this.updateStats();
    }

    restoreFavorites() {
        this.favorites.forEach(fav => {
            this.galleryItems.forEach(item => {
                if (item.dataset.title === fav.title) {
                    item.querySelector('.favorite-btn').classList.add('liked');
                }
            });
        });
    }

    updateStats() {
        document.getElementById('favoritesCount').textContent = `❤️ ${this.favorites.length}`;
    }

    handleKeyboardShortcuts(e) {
        // Only handle shortcuts when not typing in input fields
        if (e.target.tagName === 'INPUT') return;

        switch(e.key.toLowerCase()) {
            case 'd':
                if (e.ctrlKey || e.metaKey) return; // Don't interfere with browser shortcuts
                e.preventDefault();
                this.toggleDarkMode();
                this.showNotification('Dark mode toggled');
                break;
            case 's':
                if (e.ctrlKey || e.metaKey) return;
                e.preventDefault();
                this.toggleSlideshow();
                break;
            case '/':
                e.preventDefault();
                document.getElementById('searchInput').focus();
                break;
            case 'escape':
                // Close any open lightbox
                const lightbox = document.querySelector('.lightbox');
                if (lightbox) {
                    const style = lightbox.querySelector('style');
                    this.closeLightbox(lightbox, style);
                }
                break;
        }
    }

    toggleSlideshow() {
        this.isSlideShowActive = !this.isSlideShowActive;
        const btn = document.getElementById('slideshowBtn');

        if (this.isSlideShowActive) {
            btn.textContent = '⏸️';
            btn.title = 'Pause Slideshow';
            this.startSlideshow();
        } else {
            btn.textContent = '▶️';
            btn.title = 'Start Slideshow';
            clearInterval(this.slideShowInterval);
        }
    }

    startSlideshow() {
        const visibleItems = Array.from(this.galleryItems).filter(item => !item.classList.contains('hidden'));
        if (visibleItems.length === 0) return;

        let currentIndex = 0;

        this.slideShowInterval = setInterval(() => {
            const visibleItems = Array.from(this.galleryItems).filter(item => !item.classList.contains('hidden'));
            if (visibleItems.length === 0) {
                clearInterval(this.slideShowInterval);
                return;
            }

            const item = visibleItems[currentIndex];
            const index = Array.from(this.galleryItems).indexOf(item);
            this.openLightbox(index);

            currentIndex = (currentIndex + 1) % visibleItems.length;
        }, 3000);
    }

    openLightbox(index) {
        const visibleItems = Array.from(this.galleryItems).filter(item => !item.classList.contains('hidden'));
        const visibleIndex = visibleItems.findIndex(item => this.galleryItems[index] === item);

        if (visibleIndex === -1) return;

        const item = this.galleryItems[index];
        const img = item.querySelector('img');
        const imgSrc = img.src;
        const imgAlt = img.alt;
        const title = item.dataset.title;
        const description = item.dataset.description;

        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="close-lightbox">&times;</span>
                <img src="${imgSrc}" alt="${imgAlt}">
                <div class="lightbox-info">
                    <div class="lightbox-counter">${visibleIndex + 1} / ${visibleItems.length}</div>
                    <div class="lightbox-caption">${title}</div>
                    <div class="lightbox-description">${description}</div>
                </div>
                <div class="lightbox-nav">
                    <button class="nav-btn prev-btn">&#10094; Prev</button>
                    <button class="download-btn" title="Download Image">⬇️ Download</button>
                    <button class="share-btn" title="Share Image">📤 Share</button>
                    <button class="nav-btn next-btn">Next &#10095;</button>
                </div>
            </div>
        `;

        const style = this.createLightboxStyles();
        document.head.appendChild(style);
        document.body.appendChild(lightbox);

        // Event listeners
        lightbox.querySelector('.close-lightbox').addEventListener('click', () => this.closeLightbox(lightbox, style));
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) this.closeLightbox(lightbox, style);
        });

        const prevBtn = lightbox.querySelector('.prev-btn');
        const nextBtn = lightbox.querySelector('.next-btn');

        prevBtn.addEventListener('click', () => {
            const newIndex = (visibleIndex - 1 + visibleItems.length) % visibleItems.length;
            this.closeLightbox(lightbox, style);
            this.openLightbox(this.galleryItems.indexOf(visibleItems[newIndex]));
        });

        nextBtn.addEventListener('click', () => {
            const newIndex = (visibleIndex + 1) % visibleItems.length;
            this.closeLightbox(lightbox, style);
            this.openLightbox(this.galleryItems.indexOf(visibleItems[newIndex]));
        });

        // Download button
        const downloadBtn = lightbox.querySelector('.download-btn');
        downloadBtn.addEventListener('click', () => this.downloadImage(imgSrc, title));

        // Share button
        const shareBtn = lightbox.querySelector('.share-btn');
        shareBtn.addEventListener('click', () => this.shareImage(imgSrc, title, description));

        // Keyboard navigation
        const keyHandler = (e) => {
            if (e.key === 'Escape') {
                this.closeLightbox(lightbox, style);
            } else if (e.key === 'ArrowLeft') {
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                nextBtn.click();
            }
        };
        document.addEventListener('keydown', keyHandler);
        lightbox._keyHandler = keyHandler;
    }

    createLightboxStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .lightbox {
                display: flex;
                align-items: center;
                justify-content: center;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                z-index: 1000;
                animation: fadeIn 0.3s ease;
            }

            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90vh;
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            .lightbox img {
                max-width: 100%;
                max-height: 60vh;
                border-radius: 8px;
                box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
                animation: zoomIn 0.3s ease;
            }

            @keyframes zoomIn {
                from {
                    opacity: 0;
                    transform: scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }

            .close-lightbox {
                position: absolute;
                top: 20px;
                right: 30px;
                color: white;
                font-size: 40px;
                font-weight: bold;
                cursor: pointer;
                z-index: 1001;
                transition: color 0.3s ease;
            }

            .close-lightbox:hover {
                color: #ff6b6b;
            }

            .lightbox-info {
                color: white;
                text-align: center;
                margin-top: 20px;
            }

            .lightbox-counter {
                font-size: 0.9rem;
                opacity: 0.8;
                margin-bottom: 10px;
            }

            .lightbox-caption {
                font-size: 1.5rem;
                font-weight: 600;
                margin-bottom: 10px;
            }

            .lightbox-description {
                font-size: 1rem;
                opacity: 0.9;
                max-width: 500px;
            }

            .lightbox-nav {
                display: flex;
                gap: 15px;
                margin-top: 20px;
            }

            .nav-btn, .download-btn, .share-btn {
                background: rgba(255, 255, 255, 0.2);
                color: white;
                border: 2px solid white;
                padding: 10px 20px;
                font-size: 1rem;
                cursor: pointer;
                border-radius: 4px;
                transition: all 0.3s ease;
                font-weight: 500;
            }

            .nav-btn:hover, .download-btn:hover, .share-btn:hover {
                background: rgba(255, 255, 255, 0.4);
                transform: scale(1.05);
            }

            .download-btn {
                background: rgba(76, 175, 80, 0.3);
                border-color: #4CAF50;
                margin: 0 10px;
            }

            .download-btn:hover {
                background: rgba(76, 175, 80, 0.5);
            }

            .share-btn {
                background: rgba(33, 150, 243, 0.3);
                border-color: #2196F3;
                margin-right: 10px;
            }

            .share-btn:hover {
                background: rgba(33, 150, 243, 0.5);
            }

            @media (max-width: 768px) {
                .lightbox-content {
                    max-width: 95%;
                }

                .lightbox img {
                    max-height: 50vh;
                }

                .close-lightbox {
                    font-size: 30px;
                    top: 10px;
                    right: 10px;
                }

                .lightbox-caption {
                    font-size: 1.2rem;
                }

                .nav-btn, .download-btn, .share-btn {
                    padding: 8px 15px;
                    font-size: 0.9rem;
                }

                .download-btn, .share-btn {
                    margin: 0 5px;
                }
            }
        `;
        return style;
    }

    closeLightbox(lightbox, style) {
        if (lightbox._keyHandler) {
            document.removeEventListener('keydown', lightbox._keyHandler);
        }
        lightbox.remove();
        style.remove();
    }

    downloadImage(imgSrc, title) {
        const link = document.createElement('a');
        link.href = imgSrc;
        link.download = `${title.replace(/\s+/g, '_').toLowerCase()}.jpg`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    shareImage(imgSrc, title, description) {
        const shareData = {
            title: title,
            text: description,
            url: imgSrc
        };

        if (navigator.share) {
            navigator.share(shareData).catch(console.error);
        } else {
            // Fallback: copy to clipboard
            const shareText = `${title}\n${description}\n${imgSrc}`;
            navigator.clipboard.writeText(shareText).then(() => {
                this.showNotification('Image link copied to clipboard!');
            }).catch(() => {
                this.showNotification('Sharing not supported on this browser');
            });
        }
    }

    showHelp() {
        const helpModal = document.createElement('div');
        helpModal.className = 'help-modal';
        helpModal.innerHTML = `
            <div class="help-content">
                <h3>Keyboard Shortcuts</h3>
                <div class="shortcuts-list">
                    <div class="shortcut-item">
                        <span class="key">D</span>
                        <span>Toggle Dark Mode</span>
                    </div>
                    <div class="shortcut-item">
                        <span class="key">S</span>
                        <span>Start/Stop Slideshow</span>
                    </div>
                    <div class="shortcut-item">
                        <span class="key">/</span>
                        <span>Focus Search Bar</span>
                    </div>
                    <div class="shortcut-item">
                        <span class="key">Esc</span>
                        <span>Close Lightbox</span>
                    </div>
                    <div class="shortcut-item">
                        <span class="key">← →</span>
                        <span>Navigate in Lightbox</span>
                    </div>
                </div>
                <button class="close-help">Got it!</button>
            </div>
        `;

        const style = document.createElement('style');
        style.textContent = `
            .help-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                animation: fadeIn 0.3s ease;
                backdrop-filter: blur(5px);
            }

            .help-content {
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(20px);
                padding: 30px;
                border-radius: 16px;
                max-width: 400px;
                width: 90%;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                text-align: center;
            }

            body.dark-mode .help-content {
                background: rgba(26, 26, 26, 0.95);
                color: white;
            }

            .help-content h3 {
                margin: 0 0 20px 0;
                font-size: 1.5rem;
                font-weight: 600;
            }

            .shortcuts-list {
                text-align: left;
                margin-bottom: 25px;
            }

            .shortcut-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px 0;
                border-bottom: 1px solid rgba(0, 0, 0, 0.1);
            }

            body.dark-mode .shortcut-item {
                border-bottom-color: rgba(255, 255, 255, 0.1);
            }

            .key {
                background: var(--accent, #667eea);
                color: white;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 0.8rem;
                font-weight: 600;
                min-width: 30px;
                text-align: center;
            }

            .close-help {
                background: var(--accent, #667eea);
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .close-help:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(helpModal);

        helpModal.querySelector('.close-help').addEventListener('click', () => {
            helpModal.remove();
            style.remove();
        });

        helpModal.addEventListener('click', (e) => {
            if (e.target === helpModal) {
                helpModal.remove();
                style.remove();
            }
        });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 1001;
            font-weight: 500;
            animation: slideIn 0.3s ease;
            backdrop-filter: blur(10px);
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);

        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%) scale(0.9); opacity: 0; }
                to { transform: translateX(0) scale(1); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0) scale(1); opacity: 1; }
                to { transform: translateX(100%) scale(0.9); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        setTimeout(() => style.remove(), 3300);
    }
}

// Initialize gallery when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    new PhotoGallery();
    console.log('Photo Gallery initialized with enhanced features');
});
