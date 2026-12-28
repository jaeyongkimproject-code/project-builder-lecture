# Nexus Enterprise Portal - Task List

## 요청 사항 (User Request)
- 대외(Public) 카드와 대내(Private) 카드가 동일한 백그라운드 테마를 갖도록 통일하고, 다크모드 버튼 클릭 시 두 카드 모두 동시에 다크모드/라이트모드로 변경되도록 적용

## 작업 목록 (Task List)
- [x] 1. `README.md`에 대외/대내 카드 백그라운드 통일 및 동시 다크모드 전환 요청 사항 및 작업 목록 작성
- [x] 2. `style.css`에서 `.card-public`과 `.card-private`의 라이트모드 및 다크모드 배경 색상/변수를 동일하게 정비 (공통 테마 적용)
- [x] 3. 다크모드 토글 로직 수정 (`resume.html`/`resume.js` 및 `index.html`/`script.js`에서 다크모드 토글 시 `publicCard`와 `privateCard` 모두에 `dark-mode` 클래스가 함께 토글되도록 연동 또는 공통 적용)
- [x] 4. 변경 사항 검증 후 로컬 커밋 및 `./scripts/push-main.sh` 푸시
- [x] 5. 완료된 작업을 `HISTORY.md`에 이동 기록하고 `README.md` 비우기
