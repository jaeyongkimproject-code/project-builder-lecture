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
        downloadWordBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const htmlContent = `
                <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
                <head>
                    <meta charset='utf-8'>
                    <title>이력서_김재용_20240711</title>
                    <style>
                        body { font-family: 'Malgun Gothic', sans-serif; line-height: 1.6; color: #333; padding: 20px; }
                        h1 { font-size: 24px; color: #1e3a8a; border-bottom: 2px solid #2563eb; padding-bottom: 10px; margin-bottom: 20px; }
                        h2 { font-size: 18px; color: #1e40af; margin-top: 20px; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; }
                        p, li { font-size: 14px; margin-bottom: 8px; }
                        ul { margin-top: 5px; margin-bottom: 10px; }
                        .section { margin-bottom: 20px; }
                    </style>
                </head>
                <body>
                    <h1>입 사 지 원 서</h1>
                    <div class="section">
                        <h2>지원 정보 및 인적사항</h2>
                        <p><strong>지원분야:</strong> RPA 디자이너 / 백엔드 엔지니어</p>
                        <p><strong>이름:</strong> 김재용 (Kim Jaeyong)</p>
                        <p><strong>생년월일:</strong> 1994년 02월 17일 (30세)</p>
                        <p><strong>연락처:</strong> 010-4662-6492</p>
                        <p><strong>이메일:</strong> jae-yong@naver.com</p>
                        <p><strong>주소:</strong> 경기도 부천시</p>
                    </div>
                    <div class="section">
                        <h2>학력 및 병역사항</h2>
                        <p><strong>학력:</strong> 목원대학교 컴퓨터공학부 졸업 (학점 3.93/4.5)</p>
                        <p><strong>병역:</strong> 군필 (운전병 복무, 2014.01 ~ 2015.10)</p>
                    </div>
                    <div class="section">
                        <h2>보유 기술 (Tech Stack)</h2>
                        <p><strong>Back-End:</strong> TIBCO BW, Java, JSP, Spring, 리눅스 Shell</p>
                        <p><strong>Front-End:</strong> JavaScript, DOM/CSS</p>
                        <p><strong>형상관리:</strong> Git</p>
                    </div>
                    <div class="section">
                        <h2>주요 수행 프로젝트</h2>
                        <p><strong>프로젝트명:</strong> 현대백화점 차세대카드 EAI 시스템 연결 개발 (2022.12 ~ 2023.12, 5명)</p>
                        <p><strong>담당 업무:</strong></p>
                        <ul>
                            <li>대내/대외/MCI 이기종 시스템 데이터 및 서비스 연계 개발</li>
                            <li>EIMS 등록/배포 인터페이스 개발 (거래유형별 연동, 데이터 변환 Fixed -> Json)</li>
                            <li>타 시스템 DB 데이터 조회 및 연동 (Update)</li>
                            <li>SSL 인증서 발급 및 리눅스 배포 Shell 작성</li>
                            <li>Git을 이용한 형상관리</li>
                        </ul>
                    </div>
                    <div class="section">
                        <h2>자기소개서 요약</h2>
                        <p><strong>지원동기:</strong> RPA를 통한 반복 업무 자동화 및 생산성 극대화 도구 학습 및 도전</p>
                        <p><strong>직무역량:</strong> EAI 프로젝트를 통한 타 시스템 간 통합 및 자동화 성공 경험</p>
                        <p><strong>성격 장단점 및 인성역량:</strong> 높은 책임감으로 TIBCO 솔루션을 번역기로 극복하여 데드라인 엄수</p>
                    </div>
                </body>
                </html>
            `;

            const blob = new Blob(['\ufeff' + htmlContent], {
                type: 'application/msword'
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '이력서_김재용_20240711.docx';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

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
