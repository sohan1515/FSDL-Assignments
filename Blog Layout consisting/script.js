// ==================== DARK MODE TOGGLE ====================
const darkModeToggle = document.querySelector('.dark-mode-toggle');
const body = document.body;

// Load dark mode preference from localStorage
if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
}

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        darkModeToggle.textContent = '☀️';
        localStorage.setItem('darkMode', 'enabled');
    } else {
        darkModeToggle.textContent = '🌙';
        localStorage.setItem('darkMode', 'disabled');
    }
});

// ==================== SEARCH FUNCTIONALITY ====================
const searchInput = document.querySelector('.search-bar input');
const searchBtn = document.querySelector('.search-bar button');

searchBtn.addEventListener('click', () => {
    const query = searchInput.value;
    if (query.trim()) {
        alert(`Searching for: "${query}"`);
        searchInput.value = '';
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// ==================== SUBSCRIBE FUNCTIONALITY ====================
const subscribeBtn = document.querySelector('.subscribe-btn');
const emailInput = document.querySelector('.email-input');

subscribeBtn.addEventListener('click', () => {
    const email = emailInput.value;
    if (email.includes('@')) {
        alert(`Thank you! Subscribed with: ${email}`);
        emailInput.value = '';
        subscribeBtn.textContent = '✓ Subscribed';
        setTimeout(() => {
            subscribeBtn.textContent = 'Subscribe';
        }, 2000);
    } else {
        alert('Please enter a valid email address');
    }
});

// ==================== READ MORE BUTTON ====================
const readMoreBtns = document.querySelectorAll('.read-more');
readMoreBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const postTitle = e.target.closest('.post-card').querySelector('h2').textContent;
        alert(`Opening: ${postTitle}\n\nThis would navigate to the full post.`);
    });
});

// ==================== NAVIGATION ACTIVE STATE ====================
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ==================== SMOOTH SCROLL ====================
document.documentElement.style.scrollBehavior = 'smooth';

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

const postCards = document.querySelectorAll('.post-card');
postCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.5s ease';
    observer.observe(card);
});

const sidebarWidgets = document.querySelectorAll('.sidebar-widget');
sidebarWidgets.forEach((widget, index) => {
    widget.style.opacity = '0';
    widget.style.transform = 'translateX(-20px)';
    widget.style.transition = 'all 0.5s ease';
    widget.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(widget);
});

// ==================== LIKE BUTTON FUNCTIONALITY ====================
const likeBtns = document.querySelectorAll('.like-btn');
likeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('liked');
        
        if (btn.classList.contains('liked')) {
            btn.textContent = '❤️ Liked';
        } else {
            btn.textContent = '❤️ Like';
        }
    });
});

// ==================== BOOKMARK FUNCTIONALITY ====================
const bookmarkBtns = document.querySelectorAll('.bookmark-btn');
bookmarkBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('bookmarked');
        
        if (btn.classList.contains('bookmarked')) {
            btn.textContent = '🔖 Saved';
        } else {
            btn.textContent = '🔖 Save';
        }
    });
});

// ==================== SHARE MODAL ====================
const shareModal = document.getElementById('shareModal');
const shareBtns = document.querySelectorAll('.share-btn');
const closeModalBtn = document.querySelector('.close-modal');

shareBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        shareModal.classList.add('show');
    });
});

closeModalBtn.addEventListener('click', () => {
    shareModal.classList.remove('show');
});

shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) {
        shareModal.classList.remove('show');
    }
});

// Social share options
const shareOptions = document.querySelectorAll('.share-option');
shareOptions.forEach(option => {
    option.addEventListener('click', () => {
        const platform = option.classList[1];
        if (platform === 'copy') {
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        } else {
            alert(`Sharing to ${platform.charAt(0).toUpperCase() + platform.slice(1)}!`);
        }
        shareModal.classList.remove('show');
    });
});

// ==================== BACK TO TOP BUTTON ====================
const backToTopBtn = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== LOAD MORE POSTS ====================
const loadMoreBtn = document.querySelector('.load-more-btn');

if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        alert('Loading more posts...');
        loadMoreBtn.textContent = 'Loading...';
        
        setTimeout(() => {
            loadMoreBtn.textContent = 'Load More Posts';
            alert('More posts loaded! (This is a demo)');
        }, 1500);
    });
}

// ==================== CATEGORY LINKS ====================
const categoryLinks = document.querySelectorAll('.category-list a, .popular-list a');
categoryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.textContent;
        alert(`Filtering posts in: ${category}`);
    });
});

// ==================== TAG CLICK FUNCTIONALITY ====================
const tags = document.querySelectorAll('.tag');
tags.forEach(tag => {
    tag.addEventListener('click', () => {
        const tagText = tag.textContent;
        alert(`Searching for posts with tag: ${tagText}`);
    });
});

// ==================== FOLLOW BUTTON ====================
const followBtns = document.querySelectorAll('.follow-btn');
followBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('followed');
        
        if (btn.classList.contains('followed')) {
            btn.textContent = '✓ Following';
        } else {
            btn.textContent = 'Follow';
        }
    });
});

// ==================== FOOTER LINKS ====================
const footerLinks = document.querySelectorAll('footer a');
footerLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.textContent;
        alert(`Navigating to: ${page}`);
    });
});

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // Alt + D for dark mode
    if (e.altKey && e.key === 'd') {
        darkModeToggle.click();
    }
    // Alt + S for search
    if (e.altKey && e.key === 's') {
        e.preventDefault();
        searchInput.focus();
    }
});

console.log('✨ Blog interactivity loaded! Try Alt+D for dark mode or Alt+S for search');
