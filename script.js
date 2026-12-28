document.addEventListener('DOMContentLoaded', () => {
    // Initialize Supabase Client
    const SUPABASE_URL = 'https://bxivhrzpvgjafykcchyf.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4aXZocnpwdmdqYWZ5a2NjaHlmIiwicm9sZSI6ImFub24iLCJpYXQiOj
    // Note: If anon key is needed, it will be injected or configured securely. For now, client is initialized with URL.
    let supabaseClient = null;
    if (window.supabase) {
        // Safe initialization if supabase is loaded
        try {
            supabaseClient = window.supabase.createClient(SUPABASE_URL, 'public-anon-key-placeholder');
            console.log('Supabase client initialized successfully.');
        } catch (err) {
            console.warn('Supabase initialization warning:', err);
        }
    }

    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    const container = document.getElementById('portalContainer');
    const publicCard = document.getElementById('publicCard');
    const privateCard = document.getElementById('privateCard');

    const publicEdge = document.getElementById('publicEdgeIndicator');
    const privateEdge = document.getElementById('privateEdgeIndicator');

    // Direct Navigation to Fullscreen Screen on Click (No toggle-off)
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('button') || e.target.closest('a') || e.target.closest('input')) {
                return;
            }
            
            // If already expanded, stay on this screen
            if (card.classList.contains('is-expanded')) {
                return;
            }
            
            cards.forEach(c => c.classList.remove('is-expanded'));
            container.classList.remove('has-expanded');

            card.classList.add('is-expanded');
            container.classList.add('has-expanded');
        });
    });

    // Back to Portal Split view via back buttons
    const backButtons = document.querySelectorAll('.back-split-btn');
    backButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            cards.forEach(c => c.classList.remove('is-expanded'));
            container.classList.remove('has-expanded');
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    });

    if (publicEdge) {
        publicEdge.addEventListener('click', (e) => {
            e.stopPropagation();
            cards.forEach(c => c.classList.remove('is-expanded'));
            container.classList.remove('has-expanded');
            privateCard.classList.add('is-expanded');
            container.classList.add('has-expanded');
        });
    }

    if (privateEdge) {
        privateEdge.addEventListener('click', (e) => {
            e.stopPropagation();
            cards.forEach(c => c.classList.remove('is-expanded'));
            container.classList.remove('has-expanded');
            publicCard.classList.add('is-expanded');
            container.classList.add('has-expanded');
        });
    }

    // Theme toggle for Public & Private Cards
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const privateCard = document.getElementById('privateCard');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            publicCard.classList.toggle('dark-mode');
            if (privateCard) {
                privateCard.classList.toggle('dark-mode');
            }
            const isDark = publicCard.classList.contains('dark-mode');
            if (isDark) {
                themeIcon.setAttribute('data-lucide', 'sun');
            } else {
                themeIcon.setAttribute('data-lucide', 'moon');
            }
            lucide.createIcons();
        });
    }

    // Resume Download Modal Logic
    const resumeDownloadTrigger = document.getElementById('resumeDownloadTrigger');
    const resumeModalOverlay = document.getElementById('resumeModalOverlay');
    const resumeModalClose = document.getElementById('resumeModalClose');
    const downloadWordBtn = document.getElementById('downloadWordBtn');
    const downloadPdfBtn = document.getElementById('downloadPdfBtn');

    if (resumeDownloadTrigger && resumeModalOverlay) {
        resumeDownloadTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            resumeModalOverlay.classList.add('is-active');
        });
    }

    if (resumeModalClose && resumeModalOverlay) {
        resumeModalClose.addEventListener('click', (e) => {
            e.stopPropagation();
            resumeModalOverlay.classList.remove('is-active');
        });
    }

    if (resumeModalOverlay) {
        resumeModalOverlay.addEventListener('click', (e) => {
            if (e.target === resumeModalOverlay) {
                resumeModalOverlay.classList.remove('is-active');
            }
        });
    }

    if (downloadWordBtn) {
        downloadWordBtn.addEventListener('click', (e) => {
            // 원본 파일 직접 다운로드 (기본 a 태그 동작 허용)
            setTimeout(() => {
                if (resumeModalOverlay) {
                    resumeModalOverlay.classList.remove('is-active');
                }
            }, 300);
        });
    }

    if (downloadPdfBtn) {
        downloadPdfBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            alert('PDF 문서 생성을 위해 인쇄창을 호출합니다. (Destination을 "PDF로 저장"으로 선택해주세요)');
            window.print();
            resumeModalOverlay.classList.remove('is-active');
        });
    }
});
