# PayStream Web (Frontend)

Next.js 15 · TypeScript · Tailwind CSS · Zustand

백엔드(`services/`)와 **같은 저장소**에 두는 **모노레포 스타일** 프론트엔드입니다. Gradle/Java 프로젝트와 독립적으로 `npm`으로 실행합니다.

## 요구 사항

- Node.js 20+
- npm 10+

## 설치 & 실행

```bash
cd frontend
npm install
npm run dev
```

- 개발 서버: <http://localhost:3000>
- API 연동 시 게이트웨이 주소 등은 `.env.local`에 설정 (예: `NEXT_PUBLIC_API_BASE_URL`)

## 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 프로덕션 실행 |
| `npm run lint` | ESLint |

## 구조

```
frontend/
├── src/
│   ├── app/           # App Router 페이지
│   ├── components/    # UI·레이아웃·페이지 블록
│   └── stores/        # Zustand (사용자/관리자 탭 등 UI 상태)
├── package.json
└── README.md
```

## Zustand

- `userSection`: 사용자 페이지 내 로그인 / 회원가입 / 마이페이지 전환
- `adminSection`: 관리자 페이지 내 대시보드·상품·갱신 등 전환

백엔드 도메인 상태(장바구니, 인증 토큰 등)는 추후 스토어 또는 React Query 등으로 확장하면 됩니다.
