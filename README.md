# Nexus Enterprise Portal - Task List

## 요청 사항 (User Request)
- `resume.html`에 있는 `<p>` 태그 및 이력서 콘텐츠 값을 Supabase DB에서 가져와서 웹 화면뿐만 아니라 Word 문서 다운로드 시에도 DB 데이터를 동적으로 반영하도록 개선

## 작업 목록 (Task List)
- [x] 1. `resume.html` 및 `resume.js`의 Supabase DB 데이터 연동 현황 분석
- [x] 2. `resume.js`의 `downloadWordBtn` 로직이 Supabase DB에서 조회한 데이터(또는 웹 화면에 렌더링된 최신 DB 데이터)를 동적으로 참조하여 Word 표를 생성하도록 수정
- [x] 3. 변경 사항 테스트 및 검증
- [ ] 4. 변경 사항 로컬 커밋 및 `./scripts/push-main.sh` 푸시
- [ ] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기
