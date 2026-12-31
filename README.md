# AI 뉴스 수집기

해외 AI 뉴스를 RSS로 수집해 Gemini가 한국어로 번역·요약·분류하고, 뉴스 카드로 보여주는 앱입니다. 로컬 PC에서 혼자 쓰는 것을 전제로 만들었습니다.

## 주요 기능

- **로그인**: Clerk으로 로그인해야 사용할 수 있습니다.
- **뉴스 가져오기**: 버튼을 누르면 최근 24시간 안에 발행된 기사를 수집합니다. 이미 저장한 기사는 건너뜁니다.
- **번역·요약·분류**: 가져온 기사의 제목을 번역하고 본문을 요약한 뒤 카테고리를 정합니다. 무료 한도를 고려해 한 번에 최대 30건을 처리합니다.
- **카테고리**: 카테고리별로 골라 보고, 추가·수정·삭제할 수 있습니다. 삭제한 카테고리의 기사는 '기타'로 옮깁니다.
- **Notion 저장**: 뉴스 카드의 버튼으로 Notion 데이터베이스에 저장합니다. 같은 기사는 중복 저장하지 않습니다.

## 뉴스 소스

- [TechCrunch AI](https://techcrunch.com/category/artificial-intelligence/feed/)
- [The Verge AI](https://www.theverge.com/rss/ai-artificial-intelligence/index.xml)

소스는 `src/lib/news/feeds.ts`에서 바꿀 수 있습니다.

## 기술 스택

| 역할 | 기술 |
|---|---|
| 프레임워크 | Next.js 16, React 19, TypeScript |
| 스타일 | Tailwind CSS 4 |
| 로그인 | Clerk |
| 데이터베이스 | Neon (PostgreSQL), Drizzle ORM |
| 번역·요약·분류 | Google Gemini API |
| Notion 저장 | Notion MCP 서버 (`@notionhq/notion-mcp-server`) |

## 시작하기

### 1. 준비물

- Node.js 20.19 이상
- [Clerk](https://clerk.com), [Neon](https://neon.tech), [Google AI Studio](https://aistudio.google.com), [Notion](https://www.notion.so) 계정

### 2. 설치

```bash
git clone https://github.com/malgukingwangjjang/ai-news-app.git
cd ai-news-app
npm install
```

### 3. 환경 변수

프로젝트 루트에 `.env.local` 파일을 만듭니다.

```bash
# Clerk 대시보드 > API keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Neon 연결 문자열
DATABASE_URL=

# Google AI Studio
GOOGLE_GEMINI_API_KEY=
# 선택: 기본 모델(gemini-3.5-flash-lite) 대신 쓸 모델
# GEMINI_MODEL=

# Notion
NOTION_API_TOKEN=
NOTION_DATABASE_ID=
```

`.env.local`에는 비밀 키가 들어가므로 커밋하지 않습니다.

### 4. 서비스 설정

**Clerk**: 앱 코드는 로그인 여부만 확인합니다. 본인만 쓰려면 본인 계정을 만든 뒤 Clerk 대시보드에서 가입을 제한하세요.

**Gemini**: 결제를 연결하지 않은 프로젝트에서 API 키를 발급하면 무료 등급으로 사용합니다. 무료 등급의 입력과 출력은 Google의 제품 개선에 쓰일 수 있습니다.

**Notion**

1. 아래 속성을 가진 데이터베이스를 만듭니다. 속성 이름과 유형이 같아야 합니다.

   | 속성 | 유형 |
   |---|---|
   | 제목 | 제목 |
   | 요약 | 텍스트 |
   | 출처 | URL |
   | 날짜 | 날짜 |
   | 카테고리 | 선택 |

2. 통합(integration)을 만들어 토큰을 `NOTION_API_TOKEN`에 넣습니다.
3. 데이터베이스에 그 통합을 연결합니다.
4. 데이터베이스 ID를 `NOTION_DATABASE_ID`에 넣습니다.

### 5. 데이터베이스 준비

테이블을 만들고 기본 카테고리(모델·연구, 제품·서비스, 기업·투자, 정책·규제, 기타)를 넣습니다.

```bash
npm run db:migrate
```

### 6. 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000/dashboard](http://localhost:3000/dashboard)를 열고 로그인한 뒤 '뉴스 가져오기' 버튼을 누릅니다.

## 명령어

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드한 앱 실행 |
| `npm run lint` | 코드 검사 |
| `npm run db:generate` | 스키마 변경으로 마이그레이션 파일 생성 |
| `npm run db:migrate` | 마이그레이션 적용 |

## 폴더 구조

```
src/
├─ app/            화면과 서버 액션 (dashboard가 메인 화면)
├─ db/             Drizzle 스키마와 DB 연결
└─ lib/
   ├─ ai/          Gemini 호출
   ├─ news/        RSS 수집, 번역 처리, 카테고리
   └─ notion/      Notion MCP 연결과 저장
drizzle/           마이그레이션 SQL
```

## 알아둘 점

- 로컬의 `@notionhq/notion-mcp-server`는 Notion이 더 이상 적극적으로 관리하지 않아 중단될 수 있습니다.
- 요구사항은 [PRD.md](PRD.md), 화면 규칙은 [ui.md](ui.md)에 정리되어 있습니다.

## 사용한 플러그인

- Frontend Design: UI 디자인 품질 향상
- commit-commands: 깃 워크플로우 자동화
