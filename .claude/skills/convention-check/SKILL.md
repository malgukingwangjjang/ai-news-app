---
name: convention-check
description: 커밋 전에 변경된 코드를 검토한다. 코딩 컨벤션 준수 여부와 코드 품질을 점검한다.
disable-model-invocation: true
allowed-tools: Bash(git *)
---

# 코딩 컨벤션 검토

커밋 전에 변경된 코드의 품질을 검토한다.

## 절차

1. 현재 브랜치에서 변경된 코드를 가져온다.
   - `git diff main...HEAD` : 브랜치에 이미 커밋된 변경
   - `git diff HEAD` : 아직 커밋하지 않은 변경 (스테이징 포함)
   - `git status --porcelain --untracked-files=all` : 새로 만든 파일 확인. `??`로 표시된 파일은 diff에 나오지 않으므로 직접 읽는다.

   변경된 코드가 없으면 그렇게 알리고 종료한다.

2. [conventions.md](conventions.md)의 규칙을 기준으로, 변경된 코드의 각 항목을 '통과' 또는 '개선 필요'로 표시한다.
   - conventions.md의 규칙을 하나도 빠뜨리지 않는다.
   - 이번에 변경된 코드만 검토한다.

3. '개선 필요' 항목이 있으면, 파일과 줄 번호를 밝히고 어떻게 수정해야 하는지 코드 예시와 함께 알려 준다.

4. 모든 항목이 '통과'라면 `커밋 준비가 완료되었습니다!`를 출력한다.

## 참조 파일

- 검토 기준: [conventions.md](conventions.md)
