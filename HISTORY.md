# Portal Task History

## 완료일: 2026-12-24 (대내/대외 분할 포털 복원 및 이력서 분리 연동 완료)
### 요청 사항 (User Request)
- 기존 대내(Private), 대외(Public) 분할 포털 화면을 유지하면서, 이력서만 `resume.html`로 분리하여 Supabase DB 데이터와 연동하고, `index.html`의 대외 이력서 카드를 클릭 시 해당 이력서 페이지로 이동하도록 구현

### 작업 목록 (Task List)
- [x] 1. `index.html`에 기존 대내/대외 분할 포털 레이아웃 복원
- [x] 2. 대외 이력서 카드 클릭 시 Supabase 연동 이력서 상세 페이지(`resume.html` 및 `resume.js`)로 연결 설정
- [x] 3. 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료

--------------------------------------------------------------------------------

## 완료일: 2026-12-24 (이력서 페이지 분리 및 Supabase 데이터 동적 연동)
### 요청 사항 (User Request)
- `index.html`에서 이력서 페이지를 `resume.html` 및 `resume.js`로 분리하고, Supabase 정규화된 테이블(`resumes`, `resume_educations`, `resume_tech_stacks`, `resume_projects`, `resume_cover_letters`) 데이터와 연동하여 동일한 UI로 실시간 렌더링하도록 구현

### 작업 목록 (Task List)
- [x] 1. 이력서 전용 페이지 `resume.html` 작성 (기존 퍼블릭 카드 디자인 및 다운로드 모달 유지)
- [x] 2. Supabase 클라이언트 연동 및 각 정규화된 테이블(`resumes`, `resume_educations`, `resume_tech_stacks`, `resume_projects`, `resume_cover_letters`) 데이터 비동기 조회 및 바인딩 로직 구현 (`resume.js`)
- [x] 3. `index.html`에서 퍼블릭 카드 클릭 시 `resume.html`로 자연스럽게 이동하도록 링크 연동
- [x] 4. 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
