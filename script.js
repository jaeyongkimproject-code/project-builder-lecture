document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    const container = document.getElementById('portalContainer');
    const publicCard = document.getElementById('publicCard');
    const privateCard = document.getElementById('privateCard');

    // Optional click handlers for edge indicators to toggle view on mobile or touch devices
    const publicEdge = document.getElementById('publicEdgeIndicator');
    const privateEdge = document.getElementById('privateEdgeIndicator');

    if (publicEdge) {
        publicEdge.addEventListener('click', () => {
            privateCard.style.width = '88%';
            publicCard.style.width = '30%';
        });
    }

    if (privateEdge) {
        privateEdge.addEventListener('click', () => {
            publicCard.style.width = '82%';
            privateCard.style.width = '35%';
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
