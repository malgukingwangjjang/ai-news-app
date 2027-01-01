# UI 가이드: AI 뉴스 수집기

요구사항은 `PRD.md`가 기준이고, 이 문서는 화면의 모양과 동작을 정한다.

## 1. 원칙

- **깔끔하게**: 흰 카드, 옅은 회색 배경, 강조색 하나(파랑). 장식용 그라데이션과 강한 그림자는 쓰지 않는다.
- **읽기 편하게**: 한국어 요약이 화면의 주인공이다. 넉넉한 줄 간격과 여백을 둔다.
- **일관되게**: 아래의 색, 글자, 간격, 컴포넌트 클래스를 그대로 쓴다.
- 앱 이름은 **AI 뉴스 수집기**, 화면 문구는 모두 한국어로 쓴다.
- 라이트 모드(기본)와 네이비 모드를 지원한다. 색은 3장을 따르고, 레이아웃은 두 모드가 같다.

## 2. 메인 화면: 대시보드

위에서부터 헤더, 뉴스 개수 배지, 검색창, 카테고리 바, 뉴스 카드 목록 순서로 놓는다.

```
┌──────────────────────────────────────────────────────────┐
│ AI 뉴스 수집기                     [뉴스 가져오기]  (계정) │  헤더
├──────────────────────────────────────────────────────────┤
│ (전체)(모델·연구)(제품·서비스)(기업·투자)(정책·규제)(기타)(+ 카테고리 추가) │
│                                                          │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│ │ 뉴스 카드     │ │ 뉴스 카드     │ │ 뉴스 카드     │       │
│ └──────────────┘ └──────────────┘ └──────────────┘       │
└──────────────────────────────────────────────────────────┘
```

### 뉴스 개수 배지

본문 맨 위에 `총 20개의 뉴스`처럼 DB에 저장된 전체 뉴스 수를 보여준다. 카테고리나 검색에 따라 바뀌지 않는다.

`w-fit rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-xs font-medium text-zinc-700`

### 레이아웃 클래스

| 영역 | Tailwind 클래스 |
|---|---|
| 페이지 배경 (`body`) | `flex min-h-screen flex-col bg-zinc-50 text-zinc-900 antialiased` |
| 콘텐츠 폭 (헤더 안쪽, 본문 공통) | `mx-auto w-full max-w-6xl px-4 sm:px-6` |
| 헤더 | `sticky top-0 z-10 border-b border-zinc-200 bg-white` |
| 헤더 안쪽 | `flex h-16 items-center justify-between gap-2 sm:gap-4` |
| 본문 (`main`) | `py-6 space-y-6` |
| 카드 목록 | `grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3` |
| 푸터 | `mt-auto border-t border-zinc-200 bg-white` |
| 푸터 문구 | 콘텐츠 폭 + `py-6 text-center text-xs text-zinc-500` |

푸터는 모든 화면의 맨 아래에 두고, 내용이 짧아도 화면 아래에 붙인다. 문구는 `Copyright 2027 AI News Collector. Powered by Claude`이며, 한국어 문구 원칙의 예외로 영어를 쓴다.

## 3. 색상

Tailwind 기본 팔레트를 쓴다.

| 용도 | 클래스 |
|---|---|
| 페이지 배경 | `bg-zinc-50` |
| 카드·헤더 배경 | `bg-white` |
| 테두리 | `border-zinc-200` |
| 제목 | `text-zinc-900` |
| 본문 | `text-zinc-700` |
| 보조 정보 (출처, 날짜) | `text-zinc-500` |
| 강조 (주 버튼) | `bg-blue-600`, hover `bg-blue-700` |
| 링크 | `text-blue-700` |
| 선택된 카테고리 | `bg-zinc-900 text-white` |
| 완료 (Notion 저장됨) | `text-emerald-700` |
| 오류·삭제 | `text-red-700`, `bg-red-50` |

카테고리는 사용자가 추가할 수 있으므로 카테고리마다 다른 색을 두지 않는다.

### 네이비 모드

`<html data-theme="navy">`일 때 `dark:` 클래스를 적용한다. 남색 `navy-700`~`navy-950`은 `src/app/globals.css`에 정의한다.

| 라이트 | 네이비 |
|---|---|
| `bg-zinc-50` (페이지) | `dark:bg-navy-950` |
| `bg-white` (카드·헤더·입력칸) | `dark:bg-navy-900` |
| `bg-zinc-100` (hover·배지·이미지 자리) | `dark:bg-navy-800` |
| `border-zinc-200` | `dark:border-navy-700` |
| `text-zinc-900` / `700` / `500` | `dark:text-slate-100` / `300` / `400` |
| `text-blue-700` | `dark:text-blue-300` |
| 선택된 카테고리 | `dark:bg-slate-100 dark:text-navy-950` |
| 완료·오류 | `emerald`·`red`의 `950` 배경, `300` 글자 |

테마 버튼은 헤더의 `뉴스 가져오기` 왼쪽에 아이콘만 두고(`☾` / `☀`), 로그인 전에도 보여준다. 선택은 브라우저(`localStorage`)에 저장한다. 400px보다 좁은 화면에서는 `뉴스 가져오기`를 `가져오기`로 줄여 헤더가 한 줄을 유지하게 한다.

## 4. 글자

- 글꼴: 시스템 한글 글꼴을 쓴다. `src/app/globals.css`에 다음을 추가한다.

```css
@import "tailwindcss";

@theme {
  --font-sans: "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic",
    system-ui, sans-serif;
}
```

Pretendard는 PC에 설치되어 있을 때만 적용되고, 없으면 다음 글꼴을 쓴다.

| 용도 | 클래스 |
|---|---|
| 앱 이름 | `whitespace-nowrap text-lg font-bold tracking-tight sm:text-xl` |
| 카드 제목 | `text-[19px] leading-[1.45] font-bold tracking-tight break-keep` |
| 요약 | `text-[15px] leading-7 text-zinc-700 break-keep` |
| 버튼·카테고리 | `text-sm font-medium` |
| 메타 정보 | 출처 `text-xs font-semibold text-zinc-900`, 날짜 `text-xs text-zinc-500 tabular-nums` |

한국어 문장에는 `break-keep`을 써서 단어 중간에서 줄이 바뀌지 않게 한다. 긴 영문 단어가 넘치지 않도록 `wrap-anywhere`를 함께 쓴다.

## 5. 컴포넌트

### 5.1 버튼

공통:

```
inline-flex min-h-11 sm:min-h-0 items-center justify-center gap-1.5 rounded-lg px-3 sm:px-4 py-2 text-sm font-medium
cursor-pointer transition-colors
focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600
disabled:cursor-not-allowed disabled:opacity-50
```

| 종류 | 추가 클래스 | 사용처 |
|---|---|---|
| 주 버튼 | `bg-blue-600 text-white hover:bg-blue-700` | 뉴스 가져오기 |
| 보조 버튼 | `border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100` | 뉴스 저장, 취소 |
| 위험 버튼 | `bg-red-50 text-red-700 hover:bg-red-100` | 카테고리 삭제 |

### 5.2 검색창과 카테고리 바

검색창은 카테고리 바 위에 놓는다. 입력칸, 주 버튼 `검색` 순서이고, 검색 중에는 보조 버튼 `초기화`를 더한다.

- `검색` 버튼이나 `Enter`로 검색한다. 입력하는 동안에는 목록이 바뀌지 않는다.
- 선택한 카테고리 안에서 한국어 제목과 요약을 대소문자 구분 없이 찾고, 1페이지부터 보여준다.
- 빈 검색어로 검색하거나 `초기화`를 누르면 검색이 풀린다.

#### 카테고리 바

뉴스 카드 목록 **바로 위**에 가로로 놓고, 순서는 `전체` → 각 카테고리 → `+ 카테고리 추가`이다. **추가 버튼은 항상 목록의 맨 끝**에 둔다.

- 컨테이너: `flex flex-wrap items-center gap-2`
- 카테고리 공통: `min-h-11 sm:min-h-0 rounded-full border px-3.5 py-1.5 text-sm font-medium cursor-pointer transition-colors`
- 선택 안 됨: `border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100`
- 선택됨: `border-zinc-900 bg-zinc-900 text-white`, `aria-pressed="true"`
- 추가 버튼: `border-dashed border-zinc-400 text-zinc-600 hover:border-zinc-900 hover:text-zinc-900`

동작:

- 처음에는 `전체`가 선택되어 있고, 한 번에 하나만 선택한다.
- 항목이 많으면 다음 줄로 넘긴다.
- 추가 버튼을 누르면 버튼 자리가 입력칸으로 바뀐다. `Enter`로 저장하고 `Esc`로 취소한다.
- 빈 이름이나 이미 있는 이름은 저장하지 않고, 입력칸 아래에 이유를 `text-xs text-red-700`로 보여준다.

수정·삭제 (제안):

- 카테고리를 선택하면 바 아래에 `이름 수정`, `삭제` 버튼을 작게 보여준다.
- 삭제 전에 "이 카테고리의 뉴스는 '기타'로 옮겨집니다."라고 확인받는다.
- `전체`는 수정·삭제할 수 없고, `기타`(`isFallback`)는 삭제할 수 없다.

### 5.3 뉴스 카드

```
┌────────────────────────────┐
│ 대표 이미지                 │
│ TechCrunch AI    2026.12.26 │  출처 · 발행일
│ 한국어 제목                 │
│ 요약 문장이 여기에          │
│ 이어진다.                   │
│                            │
│ [모델·연구]                 │  카테고리 배지
│ ────────────────────────── │
│ 원문 보기 ↗     [뉴스 저장] │
└────────────────────────────┘
```

| 요소 | 클래스 |
|---|---|
| 카드 (`article`) | `group relative flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs` |
| 카드 hover | `-translate-y-0.5 border-zinc-400 shadow-md`, `duration-200`. 안에 포커스가 있으면 `border-zinc-400` |
| 대표 이미지 (맨 위) | `aspect-video w-full overflow-hidden border-b border-zinc-100 bg-zinc-100` 안에 `object-cover`, 카드 hover 시 `scale-[1.03]`. 없으면 `이미지 없음` (`text-zinc-600`) |
| 이미지 아래 내용 | `flex flex-1 flex-col p-5` |
| 출처 · 발행일 | 4장의 메타 정보. 출처는 왼쪽, 날짜(`time`)는 오른쪽 |
| 제목 (`h2`) | 4장의 카드 제목, `mt-2 mb-3`. 누르면 원문을 새 탭에서 연다. 링크 hover 시 `text-blue-700`과 밑줄 |
| 요약 | 4장의 요약 + `line-clamp-5`. 5줄을 넘으면 `더 보기` / `접기` 버튼 |
| 카드 아래 묶음 | `mt-auto pt-4` |
| 카테고리 배지 | `mb-3 inline-block rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700` |
| 하단 | `flex items-center justify-between gap-3 border-t border-zinc-200 pt-3` |
| 원문 링크 | `inline-flex min-h-11 sm:min-h-0 items-center text-sm font-medium text-blue-700 hover:underline` |

- 카드 오른쪽 위에 `✕` 삭제 버튼을 둔다. 누르면 확인 없이 DB에서 지우고 목록에서 없앤다. 실패하면 버튼 아래에 오류 문구를 보여준다.
- 원문 링크는 새 탭에서 연다: `target="_blank" rel="noopener noreferrer"`
- 동작 줄이기(`prefers-reduced-motion`)를 켠 PC에서는 카드 이동과 이미지 확대를 하지 않는다.
- 발행일은 `2026.12.26` 형식으로 쓰고, 없으면 생략한다.
- 카드는 최신 발행일 순으로 놓는다.

뉴스 저장(Notion) 버튼 상태:

| 상태 | 표시 |
|---|---|
| 저장 전 | 보조 버튼 `뉴스 저장` |
| 저장 중 | 비활성화, `저장 중…` |
| 저장 완료 | 비활성화한 `✓ 저장됨` 버튼 (`border-emerald-200 bg-emerald-50 text-emerald-700`, 흐리게 하지 않는다) |
| 실패 | `다시 시도` 버튼과 오류 문구 |

### 5.4 페이지 나누기

- 카드 목록은 한 페이지에 9개씩 보여주고, 목록 아래 가운데에 `처음` · `이전` · 페이지 번호 · `다음` · `끝`을 둔다.
- 번호는 첫 페이지, 마지막 페이지, 현재 페이지와 앞뒤 2페이지를 보여주고, 이어지지 않는 곳에는 `...`을 넣는다.
- `처음`·`이전`은 1페이지에서, `다음`·`끝`은 마지막 페이지에서 비활성화한다.
- 현재 페이지는 선택된 카테고리와 같은 색(`bg-zinc-900 text-white`)과 `aria-current="page"`로 표시한다.
- 페이지가 하나면 숨긴다. 카테고리를 바꾸면 1페이지로 돌아가고, 페이지를 옮기면 맨 위로 스크롤한다.

## 6. 화면 상태

| 상태 | 표시 |
|---|---|
| 목록 불러오는 중 | 헤더는 바로 표시. 카테고리 바와 카드 6개 모양의 스켈레톤 (`animate-pulse`) |
| 뉴스 가져오는 중 | 버튼 비활성화, `가져오는 중…`. 기존 카드는 그대로 두고, 1페이지에서는 목록 맨 앞에 스켈레톤 카드 3개를 더한다 |
| 가져오기 완료 | `새 뉴스 N건을 가져왔습니다.` 새 뉴스가 없으면 `새 뉴스가 없습니다.` |
| 뉴스 없음 | `아직 뉴스가 없습니다.`와 `'뉴스 가져오기'를 눌러 보세요.` (기능 구현 전에는 `뉴스 가져오기 기능은 준비 중입니다.`) |
| 검색 결과 없음 | `'검색어' 검색 결과가 없습니다.` |
| 선택한 카테고리에 뉴스 없음 | `이 카테고리에는 뉴스가 없습니다.`와 `전체 보기` 버튼 |
| 오류 | 목록 위에 `rounded-lg bg-red-50 p-4 text-sm text-red-700`, 다시 시도 버튼 포함 |

- 빈 상태는 `rounded-xl border border-dashed border-zinc-300 bg-white px-4 py-16 text-center` 상자에 가운데 정렬한다.
- 완료 문구와 오류는 `role="status"` 또는 `role="alert"`로 알린다.

## 7. 접근성

- 클릭하는 요소는 `button`이나 `a`를 쓴다.
- 모바일에서 누르는 영역의 높이는 44px(`min-h-11`) 이상으로 한다.
- 키보드 포커스 표시를 없애지 않는다.
- 색만으로 상태를 구분하지 않고 문구나 기호를 함께 쓴다.
- 아이콘만 있는 버튼에는 `aria-label`을 붙인다.
