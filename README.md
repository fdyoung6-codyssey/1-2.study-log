# 코디세이 학습 기록장

코디세이에서 배운 내용을 기록하고 복습하는 **React SPA**입니다.
코디세이 본과정 **1-2 미션 (AI/SW Basic · React SPA 만들기)** 결과물입니다.

## 배포 주소

- 서비스: https://1-2-study-log.vercel.app
- GitHub: https://github.com/fdyoung6-codyssey/1-2.study-log

## 주요 기능

- 학습 기록 등록·조회·수정·삭제 (CRUD, Supabase 원격 데이터)
- 과정·분야별 필터
- 작성·수정 폼: 필수값 검증, 에러 메시지, 제출 중 표시, 실시간 미리보기
- 로딩·에러·빈 상태를 공통 컴포넌트로 통일
- 저장·수정·삭제 성공 시 알림(Toast)
- 홈 화면 학습 요약 (총 기록, 총 학습 시간, 평균 이해도)

## 기술 스택

| 구분 | 기술 |
| --- | --- |
| UI | React 19 |
| 언어 | TypeScript |
| 빌드 | Vite |
| 라우팅 | React Router |
| 백엔드 | Supabase (PostgreSQL) |
| 스타일 | 순수 CSS |
| 배포 | Vercel |

## 실행 방법

### 1. 설치

```bash
git clone https://github.com/fdyoung6-codyssey/1-2.study-log.git
cd 1-2.study-log
npm install
```

### 2. 환경변수 설정

`.env.example`을 복사해서 `.env`를 만들고 Supabase 값을 넣습니다.

```bash
# Windows PowerShell
copy .env.example .env
# Mac / Linux
cp .env.example .env
```

```text
VITE_SUPABASE_URL=Supabase 프로젝트 URL
VITE_SUPABASE_ANON_KEY=Supabase publishable(anon) 키
```

> `.env`는 `.gitignore`에 포함되어 GitHub에 올라가지 않습니다.

### 3. Supabase 테이블 만들기

Supabase 대시보드의 SQL Editor에서 실행합니다.

```sql
create table public.study_logs (
  id bigint generated always as identity primary key,
  title text not null,
  content text not null,
  category text not null,
  study_date date not null default current_date,
  study_minutes integer check (study_minutes >= 0),
  understanding integer not null default 3 check (understanding between 1 and 5),
  created_at timestamptz not null default now()
);

grant select, insert, update, delete on public.study_logs to anon;
alter table public.study_logs enable row level security;

create policy "anyone can select" on public.study_logs for select to anon using (true);
create policy "anyone can insert" on public.study_logs for insert to anon with check (true);
create policy "anyone can update" on public.study_logs for update to anon using (true) with check (true);
create policy "anyone can delete" on public.study_logs for delete to anon using (true);
```

### 4. 실행

```bash
npm run dev      # 개발 서버: http://localhost:5173
npm run build    # 배포용 빌드
```

## 라우트

| 경로 | 화면 |
| --- | --- |
| `/` | 홈 (학습 요약 + 최근 기록) |
| `/logs` | 학습 기록 목록 + 분야 필터 |
| `/logs/new` | 새 기록 작성 |
| `/logs/:id` | 기록 상세 + 삭제 |
| `/logs/:id/edit` | 기록 수정 |
| `/about` | 소개 |
| `*` | Not Found |

## 폴더 구조

```text
src/
├─ pages/        라우트 단위 화면 (7개)
├─ components/   재사용 UI 컴포넌트 (15개)
├─ hooks/        커스텀 훅 (useLogs, useLogDetail)
├─ api/          등록·수정·삭제 요청 함수
├─ lib/          Supabase 연결
└─ types/        데이터 타입 (StudyLog)
```

## 설계 설명

### 1. 컴포넌트를 나눈 기준

- **pages**는 "주소마다 무엇을 보여 줄지"만 정하고, 화면 조각은 **components**에서 가져옵니다.
- 두 곳 이상에서 쓰이는 UI는 컴포넌트로 분리했습니다.
  - `LogList`, `LogCard`는 홈과 목록 페이지에서 함께 사용합니다.
  - `LogForm` 하나를 작성·수정 페이지에서 함께 사용합니다. 넘기는 props(`initialValues`, `submitLabel`, `onSubmit`)만 다릅니다.
- 로딩·에러·빈 상태는 `Loading`, `ErrorState`, `EmptyState`로 통일해 모든 페이지에서 같은 모양으로 보입니다.

### 2. props와 state, 상태를 둔 위치

- **state**는 컴포넌트가 기억하고 바꾸는 값, **props**는 부모가 내려 주는 값입니다.
- 상태는 **그 값을 쓰는 가장 가까운 부모**에 둡니다.

| 상태 | 위치 | 흐름 |
| --- | --- | --- |
| 목록 데이터·로딩·에러 | `useLogs` 훅 | 페이지가 받아서 `LogList`에 props로 전달 |
| 분야 필터 값 | `LogListPage` | `LogFilter`에 `value`(하향), 클릭 시 `onChange`로 부모에게 알림(상향) |
| 폼 입력값·제출 중 | `LogForm` | 저장 시 `onSubmit`으로 부모 페이지에 전달 |
| 알림 문구 | `Layout` | 페이지 이동 시 `navigate`의 `state`로 전달 |

### 3. useEffect와 데이터 요청

- `useLogs`, `useLogDetail` 안의 `useEffect`가 화면이 처음 나타날 때 Supabase에 요청합니다.
- `useLogDetail`은 의존성 배열이 `[id, reloadKey]`라서 **주소의 id가 바뀌거나 다시 시도를 누르면** 다시 요청합니다.
- 정리(cleanup) 함수에서 `ignore = true`로 바꿔, 늦게 도착한 이전 응답이 화면을 덮어쓰지 않게 했습니다.

### 4. 로딩·성공·실패·빈 상태 표현

| 상태 | 화면 |
| --- | --- |
| 로딩 | `Loading` (스피너 + 문구) |
| 실패 | `ErrorState` ("요청에 실패했습니다. 다시 시도하세요." + 다시 시도 버튼) |
| 빈 상태 | `EmptyState` ("아직 학습 기록이 없습니다." + 작성 링크) |
| 성공 | 데이터 렌더링 (`LogList`, 상세 화면 등) |

### 5. 하나의 기능이 연결되는 흐름 (예: 분야 필터)

```text
라우팅   /logs 접속 → LogListPage
컴포넌트 LogListPage 안에 LogFilter, LogList
상태     category state (처음 값 '')
이벤트   React 버튼 클릭 → onChange('React') → setCategory('React')
렌더링   category 변경 → filteredLogs 다시 계산 → LogList가 React 기록만 표시
```

### 상태 변경 → 렌더링 변화 지점

1. 분야 필터 클릭 → 목록 변경
2. 폼 입력 → 오른쪽 미리보기 변경
3. 저장·수정·삭제 성공 → 알림(Toast) 표시