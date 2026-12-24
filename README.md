# Nexus Enterprise Portal - Task List

## 요청 사항 (User Request)
- 이력서 다운로드 시 Microsoft Word 오류("일부 콘텐츠를 읽을 수 없습니다")가 발생하지 않도록 호환성 있는 `.docx` 파일 생성 및 다운로드 구현 (관리자가 이력서 페이지 내용을 수정하면 실시간 반영)

## 작업 목록 (Task List)
- [x] 1. README.md에 Word 오류 해결 및 동적 docx 다운로드 개선 요청 사항 및 작업 목록 작성
- [x] 2. `script.js`에서 Word 파일 열기 오류를 방지할 수 있도록 올바른 MIME 타입과 깨끗한 HTML/XML 구조를 가진 Word Blob 생성 로직 개선 (docx.js 기반 실시간 웹페이지 내용 동적 추출 생성 적용)
- [x] 3. 다운로드 검증 후 로컬 커밋 및 `./scripts/push-main.sh`로 푸시
- [ ] 4. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기
