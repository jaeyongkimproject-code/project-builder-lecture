# Workflow & Git Push Rules
- 제일 먼저 `README.md`를 읽고 작업을 시작한다.
- `README.md`에 실행할 작업이 없을 시 새로운 요청사항과 작업리스트를 작성한다.
- `README.md`의 작업내용 중 미비된 사항이 있을 시 아래에 추가로 요청사항 및 작업리스트를 기록한다.
- 작업 리스트 하나를 완료하면 로컬 커밋을 한 뒤 `./scripts/push-main.sh`로 푸시하고, `README.md`에 작업 완료(`[x]`) 표시를 한다.
- `README.md`의 모든 작업이 완료되면 완료된 메시지와 요구사항을 완료된 날짜와 함께 `HISTORY.md`에 옮긴 뒤 `README.md`를 비운다.
- 절대 임의의 원시 `git push` 대신 `./scripts/push-main.sh`를 사용한다.
- URL이나 스크립트에 토큰을 포함하지 않는다.

# File Management Rules
- `word *_원본.docx` 형식의 파일은 원본 보존을 위해 절대 수정하지 않는다.
