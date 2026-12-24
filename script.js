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
        downloadWordBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();

            try {
                // DOM에서 실시간 이력서 내용 추출
                const titleEl = document.querySelector('#publicCard .hero-body h1');
                const taglineEl = document.querySelector('#publicCard .tagline');
                const descEl = document.querySelector('#publicCard .hero-body .description');
                
                const featureCards = document.querySelectorAll('#publicCard .feature-card');
                
                const titleText = titleEl ? titleEl.innerText.replace(/\n/g, ' ') : '입사지원서 - 김재용';
                const taglineText = taglineEl ? taglineEl.innerText : 'RPA Designer & Backend Engineer';
                const descText = descEl ? descEl.innerText : '';

                let personalInfo = '';
                let eduInfo = '';
                let techInfo = '';
                let projectInfo = '';
                let coverLetterInfo = '';

                featureCards.forEach((card) => {
                    const h3 = card.querySelector('h3');
                    const p = card.querySelector('p');
                    if (h3 && p) {
                        const heading = h3.innerText.replace(/[\r\n]+/g, '').trim();
                        const content = p.innerText.trim();
                        if (heading.includes('인적사항')) {
                            personalInfo = content;
                        } else if (heading.includes('학력')) {
                            eduInfo = content;
                        } else if (heading.includes('보유')) {
                            techInfo = content;
                        } else if (heading.includes('프로젝트')) {
                            projectInfo = content;
                        } else if (heading.includes('자기소개서')) {
                            coverLetterInfo = content;
                        }
                    }
                });

                // docx.js를 이용한 문서 생성
                const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = window.docx;

                const doc = new Document({
                    sections: [{
                        properties: {},
                        children: [
                            new Paragraph({
                                text: "입 사 지 원 서",
                                heading: HeadingLevel.HEADING_1,
                                alignment: AlignmentType.CENTER,
                                spacing: { after: 300 }
                            }),
                            new Paragraph({
                                children: [
                                    new TextRun({ text: "지원 직무: ", bold: true }),
                                    new TextRun({ text: taglineText })
                                ],
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                children: [
                                    new TextRun({ text: titleText, italics: true })
                                ],
                                spacing: { after: 300 }
                            }),
                            new Paragraph({
                                text: "1. 지원 정보 및 인적사항",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: personalInfo || "생년월일: 1994.02.17 (30세) / 연락처: 010-4662-6492 / 이메일: jae-yong@naver.com",
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                text: "2. 학력 및 병역사항",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: eduInfo || "학력: 목원대학교 컴퓨터공학부 졸업 / 병역: 군필",
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                text: "3. 보유 기술 (Tech Stack)",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: techInfo || "Back-End: TIBCO BW, Java, JSP, Spring / Front-End: JavaScript",
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                text: "4. 주요 수행 프로젝트",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: projectInfo || "현대백화점 차세대카드 EAI 시스템 연결 개발",
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                text: "5. 자기소개서 요약",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: coverLetterInfo || "지원동기 및 직무역량",
                                spacing: { after: 200 }
                            })
                        ]
                    }]
                });

                const blob = await Packer.toBlob(doc);
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = '이력서_김재용_20240711.docx';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

            } catch (err) {
                console.error('Word 문서 생성 실패:', err);
                alert('Word 문서 생성 중 오류가 발생했습니다.');
            }

            setTimeout(() => {
                resumeModalOverlay.classList.remove('is-active');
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
