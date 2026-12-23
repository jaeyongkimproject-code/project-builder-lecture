# Nexus Enterprise Portal - Task List

## 요청 사항 (User Request)
- 관리자가 이력서 페이지의 내용을 수정하면, 해당 내용에 맞게 동적으로 `.docx` 파일이 생성되어 Word 오류 없이 완벽하게 다운로드되도록 구현

## 작업 목록 (Task List)
- [x] 1. README.md에 동적 docx 생성 및 다운로드(웹 페이지 내용 연동) 요청 사항 및 작업 목록 작성
- [ ] 2. `script.js`에 현재 이력서 페이지의 최신 내용을 실시간으로 반영하여 Word(`.docx`) 문서 Blob(HTML 기반 Word 호환 포맷)으로 동적 생성 및 다운로드하는 로직 구현
- [ ] 3. 다운로드 버튼 클릭 시 최신 이력서 내용이 반영된 파일이 `이력서_김재용_20240711.docx` 이름으로 정상 다운로드 및 Word 호환성 검증
- [ ] 4. 테스트 및 검증 후 로컬 커밋 및 `./scripts/push-main.sh`로 푸시
- [ ] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기
