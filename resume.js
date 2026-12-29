document.addEventListener('DOMContentLoaded', async () => {
    // Supabase Client Initialization
    const SUPABASE_URL = 'https://bxivhrzpvgjafykcchyf.supabase.co';
    const SUPABASE_ANON_KEY = 'public-anon-key-placeholder'; // 추후 실제 anon key 입력 가능
    let supabaseClient = null;

    // Default resume data state (fallback / initial state)
    let resumeDataState = {
        name: '김재용',
        englishName: 'Kim Jaeyong',
        tagline: 'RPA Designer & Backend Engineer',
        title: '반복 업무 자동화와 효율성을 극대화하는\n엔지니어 김재용입니다.',
        description: 'EAI 시스템 연계 및 RPA 자동화 개발 경험을 바탕으로 시스템 간 데이터 통합과 업무 프로세스 효율화를 수행합니다. 끊임없는 학습과 책임감으로 문제를 해결합니다.',
        birth: '1994.02.17 (30세)',
        phone: '010-4662-6492',
        email: 'jae-yong@naver.com',
        address: '경기도 부천시 석천로 216',
        educations: [
            { category: '학력사항', content: '목원대학교 컴퓨터공학부 졸업 (학점 3.93/4.5)' },
            { category: '병역사항', content: '군필 (운전병 복무, 2014.01 ~ 2015.10)' }
        ],
        techStacks: [
            { category_name: 'Back-End', tech_items: 'TIBCO BW, Java, JSP, Spring, 리눅스 Shell' },
            { category_name: 'Front-End', tech_items: 'JavaScript, DOM/CSS' },
            { category_name: '형상관리', tech_items: 'Git' }
        ],
        projects: [
            {
                project_name: '현대백화점 차세대카드 EAI 시스템 연결 개발',
                period: '2022.12 ~ 2023.12',
                members: '5명',
                tasks: [
                    '대내/대외/MCI 이기종 시스템 데이터 및 서비스 연계 개발',
                    'EIMS 등록/배포 인터페이스 개발 (거래유형별 연동, 데이터 변환 Fixed -> Json)',
                    'SSL 인증서 발급 및 리눅스 배포 Shell 작성, Git 형상관리'
                ]
            }
        ],
        coverLetters: [
            { section_title: '지원동기', content: 'RPA를 통한 반복 업무 자동화 및 생산성 극대화 도구 학습 및 도전' },
            { section_title: '직무역량', content: 'EAI 프로젝트를 통한 타 시스템 간 통합 및 자동화 성공 경험' },
            { section_title: '성격 장단점', content: '높은 책임감으로 TIBCO 솔루션을 번역기로 극복하여 데드라인 엄수' }
        ]
    };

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
                resumeDataState.name = resumeData.name || resumeDataState.name;
                resumeDataState.tagline = resumeData.tagline || resumeDataState.tagline;
                resumeDataState.title = resumeData.title || resumeDataState.title;
                resumeDataState.description = resumeData.description || resumeDataState.description;
                resumeDataState.birth = resumeData.birth || resumeDataState.birth;
                resumeDataState.phone = resumeData.phone || resumeDataState.phone;
                resumeDataState.email = resumeData.email || resumeDataState.email;
                resumeDataState.address = resumeData.address || resumeDataState.address;

                document.getElementById('headerName').innerHTML = `${resumeDataState.name} &bull; ${resumeDataState.tagline}`;
                document.getElementById('resumeTagline').innerText = resumeDataState.tagline;
                document.getElementById('resumeTitle').innerHTML = resumeDataState.title.replace(/\n/g, '<br>');
                document.getElementById('resumeDescription').innerText = resumeDataState.description;

                const personalHtml = `<strong>생년월일:</strong> ${resumeDataState.birth}<br><strong>연락처:</strong> ${resumeDataState.phone}<br><strong>이메일:</strong> ${resumeDataState.email}<br><strong>주소:</strong> ${resumeDataState.address}`;
                document.getElementById('personalInfoContent').innerHTML = personalHtml;
            }

            // 2. 학력 및 병역 조회
            const { data: eduData, error: eduError } = await supabaseClient
                .from('resume_educations')
                .select('*')
                .eq('resume_id', 1)
                .order('display_order', { ascending: true });

            if (eduData && !eduError && eduData.length > 0) {
                resumeDataState.educations = eduData;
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
                resumeDataState.techStacks = techData;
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
                resumeDataState.projects = projData;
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
                resumeDataState.coverLetters = coverData;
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
                const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle } = window.docx;

                const tableBorders = {
                    top: { style: BorderStyle.SINGLE, size: 4, color: "B0B0B0" },
                    bottom: { style: BorderStyle.SINGLE, size: 4, color: "B0B0B0" },
                    left: { style: BorderStyle.SINGLE, size: 4, color: "B0B0B0" },
                    right: { style: BorderStyle.SINGLE, size: 4, color: "B0B0B0" },
                    insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: "D3D3D3" },
                    insideVertical: { style: BorderStyle.SINGLE, size: 4, color: "D3D3D3" },
                };

                const createCell = (text, isHeader = false, colSpan = 1) => {
                    return new TableCell({
                        children: [new Paragraph({
                            children: [new TextRun({ text: text || "", bold: isHeader, size: 20, font: "Malgun Gothic" })],
                            alignment: AlignmentType.LEFT
                        })],
                        columnSpan: colSpan,
                        shading: isHeader ? { fill: "EFEFEF" } : undefined
                    });
                };

                // Build dynamic rows for education/military
                let eduTableRows = [];
                if (resumeDataState.educations && resumeDataState.educations.length > 0) {
                    resumeDataState.educations.forEach(edu => {
                        eduTableRows.push(
                            new TableRow({
                                children: [
                                    createCell(edu.category, true),
                                    createCell(edu.content, false, 5)
                                ]
                            })
                        );
                    });
                } else {
                    eduTableRows.push(
                        new TableRow({
                            children: [
                                createCell("학력/병역", true),
                                createCell("정보 없음", false, 5)
                            ]
                        })
                    );
                }

                // Build dynamic rows for tech stacks
                let techTableRows = [
                    new TableRow({
                        children: [
                            createCell("분야", true),
                            createCell("기술내역", true),
                            createCell("설명", true),
                            createCell("수준", true)
                        ]
                    })
                ];
                if (resumeDataState.techStacks && resumeDataState.techStacks.length > 0) {
                    resumeDataState.techStacks.forEach(tech => {
                        techTableRows.push(
                            new TableRow({
                                children: [
                                    createCell(tech.category_name),
                                    createCell(tech.tech_items),
                                    createCell("시스템 연계 및 개발"),
                                    createCell("능숙")
                                ]
                            })
                        );
                    });
                }

                // Build dynamic rows for cover letters
                let coverTableRows = [];
                if (resumeDataState.coverLetters && resumeDataState.coverLetters.length > 0) {
                    resumeDataState.coverLetters.forEach(cover => {
                        coverTableRows.push(
                            new TableRow({
                                children: [
                                    createCell(cover.section_title, true),
                                    createCell(cover.content)
                                ]
                            })
                        );
                    });
                }

                // Build dynamic rows for projects
                let projectTableRows = [];
                if (resumeDataState.projects && resumeDataState.projects.length > 0) {
                    resumeDataState.projects.forEach(proj => {
                        let tasksText = proj.tasks ? proj.tasks.join('\n- ') : '';
                        if (tasksText) tasksText = '- ' + tasksText;
                        projectTableRows.push(
                            new TableRow({ children: [createCell("프로젝트 명", true), createCell(proj.project_name)] }),
                            new TableRow({ children: [createCell("수행기간", true), createCell(`${proj.period} (${proj.members} 참여)`)] }),
                            new TableRow({ children: [createCell("개발환경", true), createCell("Tibco BW, Java, 리눅스 Shell, Git")] }),
                            new TableRow({ children: [createCell("담당역할", true), createCell("시스템 연계 및 데이터 처리")] }),
                            new TableRow({ children: [createCell("주요 업무", true), createCell(tasksText)] })
                        );
                    });
                }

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

                            // 지원분야 & 희망연봉
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: [
                                    new TableRow({
                                        children: [
                                            createCell("지원분야", true),
                                            createCell(resumeDataState.tagline || "RPA 디자이너"),
                                            createCell("희망연봉", true),
                                            createCell("회사 내규")
                                        ]
                                    })
                                ]
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 인적사항
                            new Paragraph({ text: "□ 인적사항", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: [
                                    new TableRow({
                                        children: [
                                            createCell("이 름", true),
                                            createCell(resumeDataState.name || "김재용"),
                                            createCell("영 문", true),
                                            createCell(resumeDataState.englishName || "Kim Jaeyong")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("생 년 월 일", true),
                                            createCell(resumeDataState.birth || "1994년 02월 17일 (30세)"),
                                            createCell("휴대전화", true),
                                            createCell(resumeDataState.phone || "010-4662-6492")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("e-mail", true),
                                            createCell(resumeDataState.email || "jae-yong@naver.com"),
                                            createCell("주 소", true),
                                            createCell(resumeDataState.address || "경기도 부천시 석천로 216")
                                        ]
                                    })
                                ]
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 학력 및 병역사항 (Dynamic from Supabase / State)
                            new Paragraph({ text: "□ 학력 및 병역사항", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: eduTableRows
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 보유 기술 (Dynamic from Supabase / State)
                            new Paragraph({ text: "□ 보유 기술 (Tech Stack)", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: techTableRows
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 자기소개서 요약 (Dynamic from Supabase / State)
                            new Paragraph({ text: "□ 자기소개서 요약", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: coverTableRows
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 주요 수행 프로젝트 (Dynamic from Supabase / State)
                            new Paragraph({ text: "□ 주요 수행 프로젝트", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: projectTableRows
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
