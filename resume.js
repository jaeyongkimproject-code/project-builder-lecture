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
                            children: [new TextRun({ text: text, bold: isHeader, size: 20, font: "Malgun Gothic" })],
                            alignment: AlignmentType.LEFT
                        })],
                        columnSpan: colSpan,
                        shading: isHeader ? { fill: "EFEFEF" } : undefined
                    });
                };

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
                                            createCell("RPA 디자이너"),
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
                                            createCell("김재용"),
                                            createCell("영 문", true),
                                            createCell("Kim Jaeyong")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("생 년 월 일", true),
                                            createCell("1994년 02월 17일 (30세)"),
                                            createCell("휴대전화", true),
                                            createCell("010-4662-6492")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("e-mail", true),
                                            createCell("jae-yong@naver.com"),
                                            createCell("주 소", true),
                                            createCell("경기도 부천시 석천로 216")
                                        ]
                                    })
                                ]
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 병역사항
                            new Paragraph({ text: "□ 병역사항", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: [
                                    new TableRow({
                                        children: [
                                            createCell("군필 여부", true),
                                            createCell("필"),
                                            createCell("군별/병과", true),
                                            createCell("운전병"),
                                            createCell("복무기간", true),
                                            createCell("2014.01 ~ 2015.10")
                                        ]
                                    })
                                ]
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 학력사항
                            new Paragraph({ text: "□ 학력사항", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: [
                                    new TableRow({
                                        children: [
                                            createCell("재학기간", true),
                                            createCell("학교명", true),
                                            createCell("전공", true),
                                            createCell("학점", true),
                                            createCell("구분", true)
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("2013.03 ~ 2019.02"),
                                            createCell("목원대학교"),
                                            createCell("컴퓨터공학부"),
                                            createCell("3.93/4.5"),
                                            createCell("졸업")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("2010.03 ~ 2013.02"),
                                            createCell("상원고등학교"),
                                            createCell("이공계열"),
                                            createCell("-"),
                                            createCell("졸업")
                                        ]
                                    })
                                ]
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 경력사항
                            new Paragraph({ text: "□ 경력사항", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: [
                                    new TableRow({
                                        children: [
                                            createCell("근무기간", true),
                                            createCell("회사명 및 부서", true),
                                            createCell("직위", true),
                                            createCell("담당 업무", true)
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("2022.12 ~ 재직중"),
                                            createCell("제인소프트"),
                                            createCell("사원"),
                                            createCell("Tibco를 이용한 EAI 개발 및 연계")
                                        ]
                                    })
                                ]
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 보유 기술
                            new Paragraph({ text: "□ 보유 기술 (Tech Stack)", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: [
                                    new TableRow({
                                        children: [
                                            createCell("분야", true),
                                            createCell("기술내역", true),
                                            createCell("설명", true),
                                            createCell("수준", true)
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("Back-End"),
                                            createCell("TIBCO BW"),
                                            createCell("서비스 개발 및 배포"),
                                            createCell("초급")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("Back-End"),
                                            createCell("리눅스 Shell"),
                                            createCell("프로젝트 환경 구축 및 배포 자동화"),
                                            createCell("초급")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("Back-End"),
                                            createCell("Java / Spring"),
                                            createCell("기능 메소드 호출 및 MVC 구현"),
                                            createCell("초급")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("Front-End"),
                                            createCell("JavaScript"),
                                            createCell("DOM 요소 및 CSS 수정"),
                                            createCell("초급")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("형상관리"),
                                            createCell("Git"),
                                            createCell("기본 형상관리 (pull, push 등)"),
                                            createCell("초급")
                                        ]
                                    })
                                ]
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 자기소개서
                            new Paragraph({ text: "□ 자기소개서 요약", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: [
                                    new TableRow({
                                        children: [
                                            createCell("지원동기", true),
                                            createCell("RPA는 반복적이고 시간이 많이 소요되는 업무를 자동화하여 업무 효율성을 크게 향상시킬 수 있는 기술입니다. RPA 도구와 기술을 배우고 도전하고 싶어 지원하게 되었습니다.")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("직무역량", true),
                                            createCell("EAI 프로젝트를 통해 타 시스템 간 통합과 자동화를 성공적으로 수행한 경험이 있으며, 반복 업무 자동화와 생산성 극대화 역량을 갖추었습니다.")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("입사 후 포부", true),
                                            createCell("RPA 전문가로 성장하여 더 나은 업무 환경을 만들고 회사의 비즈니스 목표 달성에 기여하겠습니다.")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("어려웠던 극복 경험", true),
                                            createCell("처음 TIBCO 솔루션을 접할 때 영어 및 정보 부재로 막막했으나, 번역기 활용과 상사 질의, 지속적인 기록을 통해 데드라인을 엄수하였습니다.")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("성격의 장단점", true),
                                            createCell("장점: 맡은 업무에 높은 책임감을 가지고 끝까지 완료하는 성실함. 단점: 실무 경험 부족을 온라인 강의와 실습을 통해 지속 보완 중.")
                                        ]
                                    })
                                ]
                            }),

                            new Paragraph({ text: "", spacing: { after: 150 } }),

                            // 수행 프로젝트
                            new Paragraph({ text: "□ 주요 수행 프로젝트", heading: HeadingLevel.HEADING_2, spacing: { before: 100, after: 100 } }),
                            new Table({
                                width: { size: 100, type: WidthType.PERCENTAGE },
                                borders: tableBorders,
                                rows: [
                                    new TableRow({
                                        children: [
                                            createCell("프로젝트 명", true),
                                            createCell("현대백화점 차세대카드 EAI 시스템 연결 개발")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("수행기간", true),
                                            createCell("2022.12 ~ 2023.12 (5명 참여)")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("개발환경", true),
                                            createCell("Tibco BW, Java, 리눅스 Shell, Git")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("담당역할", true),
                                            createCell("대내 데이터 및 시스템 연계 개발")
                                        ]
                                    }),
                                    new TableRow({
                                        children: [
                                            createCell("주요 업무", true),
                                            createCell("- 대내/대외/MCI 이기종 시스템 데이터 및 서비스 연계 개발\n- EIMS 인터페이스 등록 및 배포 거래유형별 개발 (Fixed -> Json 변환)\n- 타 시스템 DB 데이터 조회 및 연동 (Update)\n- SSL 인증서 발급 및 리눅스 배포 Shell 작성")
                                        ]
                                    })
                                ]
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
