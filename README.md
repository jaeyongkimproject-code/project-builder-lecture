# Nexus Enterprise Portal - Task List

## 요청 사항 (User Request)
- `error_screenshot`의 164555.png, 164558.png 에러("일부 콘텐츠를 읽을 수 없습니다") 해결: 원본 docx 파일(`(주)디티나우_입사지원서_김재용_20240711.docx`)을 다운로드할 때 Word에서 손상된 파일이나 잘못된 파싱으로 열리지 않도록 올바른 바이너리 응답 또는 docx 생성/다운로드 처리 구현
- 164625.png(~25) 화면이 꽉 차지 않고 검은 베젤(여백)이 출력되는 문제 해결 (`style.css` 및 포털 레이아웃의 반응형/전체 화면 채우기 스타일 수정)

## 작업 목록 (Task List)
- [ ] 1. README.md에 Word 오류 해결 및 화면 검은 베젤 해결 요청 사항 및 작업 목록 작성
- [ ] 2. 원본 `.docx` 파일 다운로드 시 브라우저가 바이너리를 온전하게 처리할 수 있도록 다운로드 링크/서블릿 로직 또는 올바른 Blob/직접 다운로드 방식 재정비 (`resume.js` 및 `resume.html`)
- [ ] 3. `style.css`에서 `portal-container`, `card`, `is-expanded` 등의 레이아웃 속성을 수정하여 화면 전체를 꽉 채우고 검은 베젤(여백) 제거
- [ ] 4. 수정 사항 검증 후 로컬 커밋 및 `./scripts/push-main.sh`로 푸시
- [ ] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기
