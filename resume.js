document.addEventListener('DOMContentLoaded', async () => {
    // Supabase Client Initialization
    const SUPABASE_URL = 'https://bxivhrzpvgjafykcchyf.supabase.co';
    const SUPABASE_ANON_KEY = 'public-anon-key-placeholder'; // 추후 실제 anon key 입력 가능
    let supabaseClient = null;

    if (window.supabase) {
        try {
            supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        } catch (err) {
            console.warn('Supabase client init error:', err);
        }
    }

    // Fetch Resume Data from Supabase if available
    if (supabaseClient) {
        try {
            // 1. 기본 프로필 정보 조회
            const { data: resumeData, error: resumeError } = await supabaseClient
                .from('resumes')
                .select('*')
                .eq('id', 1)
                .single();

            if (resumeData && !resumeError) {
                document.getElementById('headerName').innerHTML = `${resumeData.name} &bull; ${resumeData.tagline}`;
                document.getElementById('resumeTagline').innerText = resumeData.tagline;
                document.getElementById('resumeTitle').innerHTML = resumeData.title.replace(/\n/g, '<br>');
                document.getElementById('resumeDescription').innerText = resumeData.description;

                const personalHtml = `<strong>생년월일:</strong> ${resumeData.birth}<br><strong>연락처:</strong> ${resumeData.phone}<br><strong>이메일:</strong> ${resumeData.email}<br><strong>주소:</strong> ${resumeData.address}`;
                document.getElementById('personalInfoContent').innerHTML = personalHtml;
            }

            // 2. 학력 및 병역 조회
            const { data: eduData, error: eduError } = await supabaseClient
                .from('resume_educations')
                .select('*')
                .eq('resume_id', 1)
                .order('display_order', { ascending: true });

            if (eduData && !eduError && eduData.length > 0) {
                let eduHtml = '';
                eduData.forEach(item => {
                    eduHtml += `<strong>${item.category}:</strong> ${item.content}<br>`;
                });
                document.getElementById('eduInfoContent').innerHTML = eduHtml;
            }

            // 3. 기술 스택 조회
            const { data: techData, error: techError } = await supabaseClient
                .from('resume_tech_stacks')
                .select('*')
                .eq('resume_id', 1)
                .order('display_order', { ascending: true });

            if (techData && !techError && techData.length > 0) {
                let techHtml = '';
                techData.forEach(item => {
                    techHtml += `<strong>${item.category_name}:</strong> ${item.tech_items}<br>`;
                });
                document.getElementById('techInfoContent').innerHTML = techHtml;
            }

            // 4. 프로젝트 조회
            const { data: projData, error: projError } = await supabaseClient
                .from('resume_projects')
                .select('*')
                .eq('resume_id', 1)
                .order('display_order', { ascending: true });

            if (projData && !projError && projData.length > 0) {
                let projHtml = '';
                projData.forEach(proj => {
                    projHtml += `<p><strong>${proj.project_name}</strong> (${proj.period}, ${proj.members})<br>`;
                    if (proj.tasks && proj.tasks.length > 0) {
                        proj.tasks.forEach(task => {
                            projHtml += `&bull; ${task}<br>`;
                        });
                    }
                    projHtml += `</p>`;
                });
                document.getElementById('projectInfoContent').innerHTML = projHtml;
            }

            // 5. 자기소개서 조회
            const { data: coverData, error: coverError } = await supabaseClient
                .from('resume_cover_letters')
                .select('*')
                .eq('resume_id', 1)
                .order('display_order', { ascending: true });

            if (coverData && !coverError && coverData.length > 0) {
                let coverHtml = '<p>';
                coverData.forEach((cover, idx) => {
                    coverHtml += `<strong>${cover.section_title}:</strong> ${cover.content}`;
                    if (idx < coverData.length - 1) coverHtml += `<br>`;
                });
                coverHtml += '</p>';
                document.getElementById('coverLetterContent').innerHTML = coverHtml;
            }

            console.log('Successfully loaded resume data from Supabase.');
        } catch (dbErr) {
            console.warn('Supabase fetch fallback to static UI:', dbErr);
        }
    }

    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const publicCard = document.getElementById('publicCard');

    if (themeToggleBtn && publicCard) {
        themeToggleBtn.addEventListener('click', () => {
            publicCard.classList.toggle('dark-mode');
            const isDark = publicCard.classList.contains('dark-mode');

            // Sync with parent privateCard if in iframe
            try {
                const parentPrivateCard = window.parent.document.getElementById('privateCard');
                if (parentPrivateCard) {
                    if (isDark) {
                        parentPrivateCard.classList.add('dark-mode');
                    } else {
                        parentPrivateCard.classList.remove('dark-mode');
                    }
                }
            } catch (e) {
                console.warn('Could not sync with parent privateCard:', e);
            }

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
                if (!window.docx) {
                    throw new Error('docx library is not loaded in window scope.');
                }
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
                                    new TextRun({ text: "RPA Designer & Backend Engineer" })
                                ],
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                children: [
                                    new TextRun({ text: "반복 업무 자동화와 효율성을 극대화하는 엔지니어 김재용입니다.", italics: true })
                                ],
                                spacing: { after: 300 }
                            }),
                            new Paragraph({
                                text: "1. 지원 정보 및 인적사항",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: "이름: 김재용 / 생년월일: 1994.02.17 (30세) / 연락처: 010-4662-6492 / 이메일: jae-yong@naver.com / 주소: 경기도 부천시",
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                text: "2. 학력 및 병역사항",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: "학력: 목원대학교 컴퓨터공학부 졸업 (학점 3.93/4.5) / 병역: 군필 (운전병 복무, 2014.01 ~ 2015.10)",
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                text: "3. 보유 기술 (Tech Stack)",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: "Back-End: TIBCO BW, Java, JSP, Spring, 리눅스 Shell | Front-End: JavaScript, DOM/CSS | 형상관리: Git",
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                text: "4. 주요 수행 프로젝트",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: "프로젝트명: 현대백화점 차세대카드 EAI 시스템 연결 개발 (2022.12 ~ 2023.12, 5명)\n- 대내/대외/MCI 이기종 시스템 데이터 및 서비스 연계 개발\n- EIMS 등록/배포 인터페이스 개발\n- SSL 인증서 발급 및 리눅스 배포 Shell 작성",
                                spacing: { after: 200 }
                            }),
                            new Paragraph({
                                text: "5. 자기소개서 요약",
                                heading: HeadingLevel.HEADING_2,
                                spacing: { before: 200, after: 100 }
                            }),
                            new Paragraph({
                                text: "지원동기: RPA를 통한 반복 업무 자동화 및 생산성 극대화 도구 학습 및 도전\n직무역량: EAI 프로젝트를 통한 타 시스템 간 통합 및 자동화 성공 경험",
                                spacing: { after: 200 }
                            })
                        ]
                    }]
                });

                const blob = await Packer.toBlob(doc);
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = '(주)디티나우_입사지원서_김재용_20240711.docx';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

            } catch (err) {
                console.error('Word 문서 생성 실패:', err);
                alert('Word 문서 생성 중 오류가 발생했습니다.');
            }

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
