# Nexus Enterprise Portal - Task List

## 요청 사항 (User Request)
- `error_screenshot`에 있는 Word 문서 다운로드 오류("Word 문서 생성 중 오류가 발생했습니다.") 해결: `resume.html`에 `docx` 라이브러리 CDN(스크립트) 추가 및 브라우저 환경에서 `.docx` 파일 생성/다운로드 로직 정상 작동 보장

## 작업 목록 (Task List)
- [x] 1. `README.md`에 Word 다운로드 오류 해결 요청 사항 및 작업 목록 작성
- [x] 2. `resume.html`에 `docx` 생성 라이브러리 CDN 스크립트(unpkg 또는 jsDelivr docx UMD) 추가
- [x] 3. `resume.js`의 Word 다운로드 로직(`window.docx`) 검증 및 오류 처리 보완
- [x] 4. Word 문서 다운로드 기능 테스트 후 로컬 커밋 및 `./scripts/push-main.sh` 푸시
- [ ] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기
