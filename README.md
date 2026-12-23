# 코디세이 학습 기록장

코디세이에서 배운 내용을 기록하고 복습하는 **React SPA**입니다.
코디세이 본과정 **1-2 미션 (AI/SW Basic · React SPA 만들기)** 결과물입니다.


## 평가 항목별 근거 바로가기

> 평가하시는 분이 근거를 빨리 찾을 수 있도록 요약했습니다. 자세한 내용은 아래 각 섹션에 있습니다.

| 항목 | 근거 | 위치 |
| --- | --- | --- |
| 배포 | 배포 URL: **https://1-2-study-log.vercel.app** (Vercel, 로그인 없이 접속 가능) | `## 배포 주소` |
| 배포 환경 CRUD 동작 | 2026-12-10 게스트 창에서 등록·조회·수정·삭제·새로고침·Not Found·요청 실패 9가지를 직접 확인한 기록 | `## 배포 환경 동작 확인` |
| props와 state의 차이 | 아래 `props와 state 구분` 요약 | 이 섹션 |
| Supabase 선택 이유와 연동 어려움 | 선택 이유 4가지, 연동하며 겪은 문제 6가지와 해결 방법 | `## Supabase를 선택한 이유와 연동 과정` |

### props와 state 구분

| 구분 | props | state |
| --- | --- | --- |
| 위치 | 부모 컴포넌트가 만들어 자식에게 전달 | 컴포넌트 자기 안에서 `useState`로 만듦 |
| 소유권 | 부모가 가짐. 자식은 읽기만 함 | 그 컴포넌트가 가짐. 직접 바꿀 수 있음 |
| 바뀌는 방법 | 부모의 state가 바뀌면 새 값이 다시 내려옴 | `setState`를 호출하면 바뀌고 화면이 다시 그려짐 |

이 프로젝트의 예시:

- **`LogListPage` → `LogFilter`**: 선택된 분야는 `LogListPage`의 **state**입니다. `LogFilter`는 이 값을 `value` **props**로 받아 보여 주고, 클릭하면 `onChange` **props**(함수)로 부모에게 알립니다. 부모가 state를 바꾸면 새 `value`가 다시 내려옵니다. (props는 아래로, 이벤트는 위로)
- **`LogListPage` → `LogList` → `LogCard`**: 목록 데이터 `logs`는 `useLogs` 훅의 **state**이고, `LogList`와 `LogCard`는 이를 **props**로 받아 화면만 그립니다.
- **`LogForm`**: 입력값 `values`, 제출 중 `submitting`은 폼 안의 **state**입니다. 처음 값(`initialValues`)과 저장 버튼 문구(`submitLabel`)는 등록·수정 페이지가 **props**로 넘겨줍니다. 그래서 같은 폼을 등록과 수정에 함께 씁니다.

## 배포 주소

- 서비스: https://1-2-study-log.vercel.app
- GitHub: https://github.com/fdyoung6-codyssey/1-2.study-log


## 배포 환경 동작 확인

2026-12-10, 로그인하지 않은 **게스트 창**에서 배포 주소 https://1-2-study-log.vercel.app 에서 직접 확인했습니다.

| # | 확인 항목 | 한 일 | 결과 |
| --- | --- | --- | --- |
| 1 | 목록 조회 (R) | `/logs` 접속 | Supabase의 기록 카드 5개 표시, 분야 필터 동작 |
| 2 | 등록 (C) | `/logs/new`에서 "기록 테스트2" 작성 후 저장 | `/logs/6`으로 이동, "학습 기록을 저장했습니다." 알림 |
| 3 | 상세 조회 (R) | `/logs/6` 접속 | 제목·분야·학습일·이해도·내용 표시 |
| 4 | 새로고침 | `/logs/6`에서 F5 | 404 없이 상세 다시 표시 (`vercel.json` rewrites) |
| 5 | 수정 (U) | 수정 화면에서 내용 한 줄 추가 후 수정 완료 | 상세에 바뀐 내용 표시, "학습 기록을 수정했습니다." 알림 |
| 6 | 삭제 (D) | 상세에서 삭제 → 확인 | `/logs`로 이동, 카드 사라짐, "학습 기록을 삭제했습니다." 알림 |
| 7 | 홈 요약 | 등록 후 `/` 접속 | 총 기록 수·평균 이해도가 새 기록을 반영해 바뀜 |
| 8 | Not Found | `/abc` 접속 | "페이지를 찾을 수 없습니다" 표시 |
| 9 | 요청 실패 | 개발자 도구 Network를 Offline으로 바꾼 뒤 목록 이동 | "요청에 실패했습니다. 다시 시도하세요." + 다시 시도 버튼, 온라인 복구 후 다시 시도하면 목록 표시 |

> 직접 확인하려면 배포 주소에서 위 순서대로 해 보면 됩니다. 로그인은 필요 없습니다.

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


## Supabase를 선택한 이유와 연동 과정

### 선택한 이유

- **표(테이블) 구조가 학습 기록과 잘 맞습니다.** 기록 하나가 제목·내용·분야·학습일·시간·이해도로 모양이 정해져 있어, PostgreSQL 테이블 하나(`study_logs`)로 깔끔하게 표현됩니다.
- **SQL로 규칙을 데이터베이스에 직접 걸 수 있습니다.** 이해도는 1~5만 허용(`check`), 학습 시간은 0 이상만 허용해서 화면 검증을 빠뜨려도 잘못된 값이 저장되지 않습니다.
- **대시보드의 Table Editor**에서 저장된 데이터를 바로 눈으로 확인할 수 있어 CRUD 결과를 검증하기 쉽습니다.
- 백엔드 서버를 직접 만들지 않아도 `@supabase/supabase-js`로 React에서 바로 요청할 수 있습니다. (원문: 백엔드 서버 구현은 요구하지 않음)

### 연동하면서 겪은 문제와 해결

| 문제 | 원인 | 해결 |
| --- | --- | --- |
| 테이블을 만들어도 앱에서 접근하지 못할 수 있음 | 새 프로젝트 설정에서 "새 테이블에 API 접근 권한 자동 부여"가 꺼져 있음 | SQL에 `grant select, insert, update, delete ... to anon` 추가 |
| RLS를 켜면 모든 요청이 막힘 | RLS는 정책이 없으면 기본적으로 전부 거부 | 조회·등록·수정·삭제 정책 4개를 `anon`에 허용 (원문에서 권한 설계는 필수가 아님) |
| API 키가 GitHub에 올라갈 위험 | Vite 기본 `.gitignore`에 `.env`가 없음 | `.gitignore`에 `.env`, `.env.*` 추가, `.env.example`만 업로드 |
| `.env`를 만들었는데 값이 읽히지 않음 | Vite는 개발 서버를 켤 때만 `.env`를 읽음 | `npm run dev`를 끄고 다시 실행 |
| 배포 환경에서 하얀 화면이 될 위험 | `.env`는 GitHub에 없으므로 Vercel이 키를 모름 | Vercel 대시보드에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 등록. `lib/supabase.ts`에서 값이 없으면 바로 오류를 내도록 해서 누락을 빨리 발견 |
| SQL Editor에 붙여 넣은 코드가 바뀜 | 브라우저 자동 번역이 대시보드와 코드까지 번역 | 해당 사이트 번역 끄기 |

### 보안 참고

브라우저에는 공개용(anon/publishable) 키만 사용하고, 모든 권한을 가진 `service_role` 키는 사용하지 않았습니다. 현재 정책은 누구나 수정할 수 있으므로, 로그인(보너스 과제)을 붙이면 "로그인한 사용자만" 쓰도록 정책을 바꿀 수 있습니다.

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


## 보너스: 성능 최적화 (useMemo)

화면이 다시 그려질 때마다 같은 계산을 반복하지 않도록, 계산 결과를 기억해 두는 `useMemo`를 두 곳에 적용했습니다.

| 위치 | 기억해 두는 값 | 다시 계산하는 때 (의존성) |
| --- | --- | --- |
| `src/pages/HomePage.tsx` | 총 기록 수, 총 학습 시간, 평균 이해도 | `[logs]` |
| `src/pages/HomePage.tsx` | 최근 기록 3개 (`logs.slice(0, 3)`) | `[logs]` |
| `src/pages/LogListPage.tsx` | 분야 필터로 걸러진 목록 | `[logs, category]` |

- `slice`와 `filter`는 실행할 때마다 **새 배열**을 만듭니다. `useMemo`로 감싸면 `logs`가 같을 때 같은 배열을 다시 써서, 자식 컴포넌트(`LogList`)가 받는 props도 그대로 유지됩니다.
- 분야 필터의 의존성에 `category`를 넣지 않으면 버튼을 눌러도 목록이 바뀌지 않으므로, 계산에 쓰는 값은 모두 의존성에 넣었습니다.
- `LogFilter`에 넘기는 `onChange={setCategory}`에는 `useCallback`을 쓰지 않았습니다. React가 만든 state 변경 함수는 처음부터 항상 같은 함수이기 때문입니다.
- 지금은 기록이 10여 개라 속도 차이는 거의 없습니다. 기록이 수백 개로 늘어나도 불필요한 계산이 반복되지 않도록 미리 적용했습니다.
- 작업은 `feature/memo` 브랜치에서 하고 `main`에 병합했습니다.


## 보너스: 전역 상태 관리 (알림 Context)

미션의 보너스 예시(로그인 사용자, 테마, 알림) 중 **알림**을 React Context로 관리합니다.

| 파일 | 역할 |
| --- | --- |
| `src/contexts/toastContext.ts` | `ToastContext`와 `useToast()` 훅 |
| `src/contexts/ToastProvider.tsx` | 알림 state를 가지고 `Toast`를 그림, 3초 뒤 자동으로 닫기 |
| `src/main.tsx` | `BrowserRouter` 안에서 `<App />`을 `ToastProvider`로 감쌈 |
| 등록·수정·상세 페이지 | `const { showToast } = useToast()` → `showToast('학습 기록을 저장했습니다.')` |

**바꾸기 전과 후**

| | 전 | 후 |
| --- | --- | --- |
| 알림을 띄우는 법 | `navigate('/logs', { state: { message } })`로 이동하면서 문구를 실어 보냄 | 어디서든 `showToast(message, type?)` 한 줄 |
| 알림 코드 위치 | `Layout`이 주소의 state를 읽고 타이머까지 관리 | `ToastProvider` 한 곳 (`Layout`은 틀만 그림) |
| 페이지 이동 없이 알림 | 불가능 | 가능 |

- Provider를 페이지 바깥(`main.tsx`)에 두어서, `showToast` 직후 다른 페이지로 이동해도 알림이 사라지지 않습니다.
- `showToast`는 `useCallback`으로, Context에 넘기는 값은 `useMemo`로 감싸서 매번 새로 만들어지지 않게 했습니다.
- `showToast('메시지', 'error')`처럼 두 번째 값을 주면 빨간 알림이 뜹니다.
- `useToast()`를 Provider 밖에서 쓰면 바로 에러를 내서 감싸기를 빠뜨린 실수를 빨리 알 수 있습니다.
- 작업은 `feature/toast-context` 브랜치에서 하고 `main`에 병합했습니다.