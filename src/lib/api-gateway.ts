/**
 * 브라우저·클라이언트에서 API Gateway origin 만 반환합니다. 끝 슬래시는 제거합니다.
 *
 * NEXT_PUBLIC_* 는 `next dev` / `next build` 시점에 번들에 박힙니다.
 * .env.local 이 없으면 클라이언트에서는 빈 값이 되므로, 로컬 개발 편의상
 * development 일 때만 README·.env.example 과 동일한 기본값을 씁니다.
 */
export function getApiGatewayOrigin(): string {
  const fromEnv = (process.env.NEXT_PUBLIC_API_GATEWAY_URL ?? '').replace(
    /\/$/,
    '',
  );
  if (fromEnv) return fromEnv;
  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:8000';
  }
  return '';
}
