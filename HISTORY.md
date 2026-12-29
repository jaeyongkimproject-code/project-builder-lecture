# Portal Task History

## 완료일: 2026-12-29 (script.js 내 SUPABASE_ANON_KEY 자격 증명 마스킹 보안 조치 완료)
### 요청 사항 (User Request)
- `script.js`에 노출되어 있는 `SUPABASE_ANON_KEY` 보안 조치: 민감한 JWT 키 대신 `'public-anon-key-placeholder'` 플레이스홀더로 마스킹하여 자격 증명 보호

### 작업 목록 (Task List)
- [x] 1. `script.js`에 노출된 `SUPABASE_ANON_KEY` 확인 및 보안 조치 필요성 식별
- [x] 2. `script.js`의 민감한 `SUPABASE_ANON_KEY` 값을 안전한 플레이스홀더(`'public-anon-key-placeholder'`)로 교체
- [x] 3. 변경 사항 검증
- [x] 4. 변경 사항 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기 완료

## 완료일: 2026-12-29 (이력서 Word 다운로드 시 실제 표(Table) 구조 적용 완료)
### 요청 사항 (User Request)
- "표 형태의 word가 아니다": 원본 이력서와 동일하게 실제 Word 표(`Table`, `TableRow`, `TableCell`) 구조를 사용하여 인적사항, 학력, 보유 기술, 수행 프로젝트, 자기소개서 등이 표 형식으로 깔끔하게 출력되도록 `resume.js` 개선

### 작업 목록 (Task List)
- [x] 1. 원본 Word 파일의 표 구조 분석 (인적사항, 학력, 보유기술, 프로젝트, 자기소개서 등 표 레이아웃 매핑)
- [x] 2. `resume.js`의 `downloadWordBtn` 로직을 `docx` 라이브러리의 `Table`, `TableRow`, `TableCell`을 활용하여 실제 표(Table) 형태로 생성되도록 구현
- [x] 3. 생성된 Word 문서가 표 형태와 원본 서식을 정확히 유지하는지 검증
- [x] 4. 변경 사항 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기 완료

## 완료일: 2026-12-29 (에러 스크린샷 반영 Word 문서 파싱/손상 오류 해결 완료)
### 요청 사항 (User Request)
- 에러 스크린샷 확인("일부 콘텐츠를 읽을 수 없습니다", "파일을 열 때 Word에 오류가 발생했습니다"): 원본 docx 파일 대신 `docx.js` 라이브러리를 사용하여 클라이언트 측에서 깨끗하고 오류 없는 Word 문서를 동적 생성하도록 수정

### 작업 목록 (Task List)
- [x] 1. 에러 스크린샷 분석 완료 (Word의 콘텐츠 손상/파싱 오류 에러 다이얼로그 확인)
- [x] 2. `resume.js`의 `downloadWordBtn` 클릭 이벤트 로직을 `docx` 라이브러리를 이용해 표(Table)와 정교한 서식을 갖춘 `.docx` 동적 생성 방식으로 구현
- [x] 3. Word 문서 생성 및 다운로드 테스트 후 오류 없음 검증
- [x] 4. 변경 사항 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기 완료

## 완료일: 2026-12-29 (Word 문서 다운로드 오류(fetch 한글 파일명 문제) 해결 완료)
### 요청 사항 (User Request)
- word 다운로드시 오류 발생해 고쳐. (fetch 기반 파일 다운로드 시 한글 파일명 및 경로 문제로 인한 오류 해결)

### 작업 목록 (Task List)
- [x] 1. Word 다운로드 오류 원인 분석 (`fetch`의 한글 파일명 URL 인코딩 및 경로 문제)
- [x] 2. `resume.js`의 `downloadWordBtn` 클릭 이벤트 수정 (링크 기본 동작 유지하여 안정적인 다운로드 보장)
- [x] 3. Word 다운로드 기능 검증
- [x] 4. 변경 사항 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기 완료

## 완료일: 2026-12-29 (이력서 다운로드 시 원본 서식(표, 사진 등) 유지 기능 개선 완료)
### 요청 사항 (User Request)
- 이력서 다운로드 시 원본(`(주)디티나우_입사지원서_김재용_20240711.docx`)과 동일한 서식(표, 사진 등)을 유지하여 생성되도록 개선

### 작업 목록 (Task List)
- [x] 1. 원본 Word 파일의 구조(표 구성, 이미지 위치, 스타일) 분석
- [x] 2. `resume.js`의 `downloadWordBtn` 클릭 이벤트 로직을 원본 서식에 맞게 수정 (표 구조 구현 및 이미지 포함)
- [x] 3. 생성된 Word 파일의 레이아웃이 원본과 일치하는지 검증
- [x] 4. 변경 사항 확인 후 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기 완료

## 완료일: 2026-12-29 (원본 Word 파일 수정 금지 규칙 추가 완료)
### 요청 사항 (User Request)
- `word *_원본.docx` 파일은 수정하지 않도록 하는 규칙을 `GEMINI.md`에 추가

### 작업 목록 (Task List)
- [x] 1. `GEMINI.md`에 `word *_원본.docx` 수정 금지 규칙 추가 완료
- [x] 2. 변경 사항 확인 후 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 3. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기 완료

## 완료일: 2026-12-28 (Word 문서 다운로드 오류 해결 완료)
### 요청 사항 (User Request)
- `error_screenshot`에 있는 Word 문서 다운로드 오류("Word 문서 생성 중 오류가 발생했습니다.") 해결: `resume.html`에 `docx` 라이브러리 CDN(스크립트) 추가 및 브라우저 환경에서 `.docx` 파일 생성/다운로드 로직 정상 작동 보장

### 작업 목록 (Task List)
- [x] 1. `README.md`에 Word 다운로드 오류 해결 요청 사항 및 작업 목록 작성
- [x] 2. `resume.html`에 `docx` 생성 라이브러리 CDN 스크립트 추가
- [x] 3. `resume.js`의 Word 다운로드 로직(`window.docx`) 검증 및 오류 처리 보완
- [x] 4. Word 문서 다운로드 기능 테스트 후 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기 완료

## 완료일: 2026-12-28 (대외/대내 카드 백그라운드 통일 및 동시 다크모드 적용 완료)
### 요청 사항 (User Request)
- 대외(Public) 카드와 대내(Private) 카드가 동일한 백그라운드 테마를 갖도록 통일하고, 다크모드 버튼 클릭 시 두 카드 모두 동시에 다크모드/라이트모드로 변경되도록 적용

### 작업 목록 (Task List)
- [x] 1. `README.md`에 대외/대내 카드 백그라운드 통일 및 동시 다크모드 전환 요청 사항 및 작업 목록 작성
- [x] 2. `style.css`에서 `.card-public`과 `.card-private`의 라이트모드 및 다크모드 배경 색상/변수를 동일하게 정비 (공통 테마 적용)
- [x] 3. 다크모드 토글 로직 수정 (`resume.html`/`resume.js` 및 `index.html`/`script.js`에서 다크모드 토글 시 `publicCard`와 `privateCard` 모두에 `dark-mode` 클래스가 함께 토글되도록 연동 또는 공통 적용)
- [x] 4. 변경 사항 검증 후 로컬 커밋 및 `./scripts/push-main.sh` 푸시 완료
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기 완료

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
