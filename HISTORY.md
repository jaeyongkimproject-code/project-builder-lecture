# Portal Task History

## 완료일: 2026-12-24 (Word 열기 오류 및 화면 검은 베젤 문제 해결 완료)
### 요청 사항 (User Request)
- `error_screenshot`의 164555.png, 164558.png 에러("일부 콘텐츠를 읽을 수 없습니다") 해결: `docx.js`를 이용해 오류 없는 표준 `.docx` 문서 Blob 동적 생성으로 수정
- 164625.png(~25) 화면 검은 베젤(여백) 출력 문제 해결: `style.css`에서 `body, html` 및 `.portal-container`의 크기 및 위치 속성(`fixed`, `100vw/100vh`) 정돈

### 작업 목록 (Task List)
- [x] 1. README.md에 Word 오류 해결 및 화면 검은 베젤 해결 요청 사항 및 작업 목록 작성
- [x] 2. `resume.js`에 `docx.js` 기반 손상 없는 표준 워크 파일 생성 다운로드 로직 구현
- [x] 3. `style.css`에 뷰포트 전체 채우기 및 검은 베젤 제거 레이아웃 수정 적용
- [x] 4. 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기
