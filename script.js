document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    const container = document.getElementById('portalContainer');
    const publicCard = document.getElementById('publicCard');
    const privateCard = document.getElementById('privateCard');

    const publicEdge = document.getElementById('publicEdgeIndicator');
    const privateEdge = document.getElementById('privateEdgeIndicator');

    // Card Fullscreen Toggle Logic
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('button') || e.target.closest('a') || e.target.closest('input')) {
                return;
            }
            
            const isCurrentlyExpanded = card.classList.contains('is-expanded');
            
            cards.forEach(c => c.classList.remove('is-expanded'));
            container.classList.remove('has-expanded');

            if (!isCurrentlyExpanded) {
                card.classList.add('is-expanded');
                container.classList.add('has-expanded');
            }
        });
    });

    if (publicEdge) {
        publicEdge.addEventListener('click', (e) => {
            e.stopPropagation();
            cards.forEach(c => c.classList.remove('is-expanded'));
            container.classList.remove('has-expanded');
            publicCard.classList.add('is-expanded');
            container.classList.add('has-expanded');
        });
    }

    if (privateEdge) {
        privateEdge.addEventListener('click', (e) => {
            e.stopPropagation();
            cards.forEach(c => c.classList.remove('is-expanded'));
            container.classList.remove('has-expanded');
            privateCard.classList.add('is-expanded');
            container.classList.add('has-expanded');
        });
    }

    // Theme toggle for Public Card
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            publicCard.classList.toggle('dark-mode');
            const isDark = publicCard.classList.contains('dark-mode');
            if (isDark) {
                themeIcon.setAttribute('data-lucide', 'sun');
            } else {
                themeIcon.setAttribute('data-lucide', 'moon');
            }
            lucide.createIcons();
        });
    }
});
