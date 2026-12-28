# Portal Task History

## 완료일: 2026-12-28 (이력서 다크모드 토글 기능 수정 완료)
### 요청 사항 (User Request)
- `resume.html`에서 다크모드 전환 버튼/기능이 작동하지 않는 문제 해결 (`resume.html` 및 `resume.js` / `style.css`의 다크모드 토글 로직 및 스타일 점검 및 수정)

### 작업 목록 (Task List)
- [x] 1. `README.md`에 다크모드 미작동 수정 요청 사항 및 작업 목록 작성
- [x] 2. `resume.html`, `resume.js`, `style.css`에서 다크모드 관련 토글 버튼, 이벤트 리스너, CSS 변수 및 클래스 적용 상태 조사 및 분석
- [x] 3. 다크모드 토글 기능 구현 및 스타일 보완 (`resume.js`에 `publicCard` 대상 `dark-mode` 토글 핸들러 적용, `style.css`에 `--pub-bg`, `--pub-surface` 등 다크모드 변수 추가)
- [x] 4. 다크모드 작동 검증 후 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기 완료

## 완료일: 2026-12-24 (이력서 화면 꽉 찬 레이아웃 변경 완료)
### 요청 사항 (User Request)
- 이력서 페이지(`resume.html`)가 여백이나 검은 베젤 없이 화면 전체(100% width/height)를 꽉 채우도록 스타일 수정

### 작업 목록 (Task List)
- [x] 1. `resume.html` 내 `publicCard` 스타일 속성에서 `max-width` 및 `margin`을 제거하고 `width: 100%; height: 100%;` 전면 확장 적용
- [x] 2. 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
