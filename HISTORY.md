# Portal Task History

## 완료일: 2026-12-24 (이력서 페이지 분리 및 Supabase 데이터 동적 연동)
### 요청 사항 (User Request)
- `index.html`에서 이력서 페이지를 `resume.html` 및 `resume.js`로 분리하고, Supabase 정규화된 테이블(`resumes`, `resume_educations`, `resume_tech_stacks`, `resume_projects`, `resume_cover_letters`) 데이터와 연동하여 동일한 UI로 실시간 렌더링하도록 구현

### 작업 목록 (Task List)
- [x] 1. 이력서 전용 페이지 `resume.html` 작성 (기존 퍼블릭 카드 디자인 및 다운로드 모달 유지)
- [x] 2. Supabase 클라이언트 연동 및 각 정규화된 테이블(`resumes`, `resume_educations`, `resume_tech_stacks`, `resume_projects`, `resume_cover_letters`) 데이터 비동기 조회 및 바인딩 로직 구현 (`resume.js`)
- [x] 3. `index.html`에서 퍼블릭 카드 클릭 시 `resume.html`로 자연스럽게 이동하도록 링크 연동
- [x] 4. 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료

--------------------------------------------------------------------------------

## 완료일: 2026-12-24 (테이블 정규화 및 생성일/수정일 추가)
### 요청 사항 (User Request)
- Supabase 테이블을 확장성 있는 정규화된 테이블 구조로 변경하고, 생성일(`created_at`), 수정일(`updated_at`) 컬럼 및 자동 갱신 트리거 추가

### 작업 목록 (Task List)
- [x] 1. `supabase_schema.sql`에 정규화된 5개 테이블 스키마 작성
- [x] 2. 모든 테이블에 `created_at`, `updated_at` 및 `update_updated_at_column()` 트리거 적용
