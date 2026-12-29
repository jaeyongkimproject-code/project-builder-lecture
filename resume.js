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
                // 원본 Word 파일((주)디티나우_입사지원서_김재용_20240711.docx)을 직접 페치하여 다운로드 (표, 사진, 서식 완벽 유지)
                const response = await fetch('(주)디티나우_입사지원서_김재용_20240711.docx');
                if (!response.ok) {
                    throw new Error('원본 Word 파일을 불러오지 못했습니다.');
                }
                const blob = await response.blob();
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = '(주)디티나우_입사지원서_김재용_20240711.docx';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            } catch (err) {
                console.error('Word 문서 다운로드 실패:', err);
                alert('Word 문서 다운로드 중 오류가 발생했습니다.');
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
