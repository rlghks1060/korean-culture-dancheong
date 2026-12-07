/**
 * Vercel Serverless Function template (/api/health).
 *
 * Dancheong Decoded currently runs entirely in the React frontend with no
 * required backend server. Add any future server-side routes as additional
 * files inside /api (e.g. /api/feedback.ts).
 */
export function GET(): Response {
  return new Response(
    JSON.stringify({
      status: 'ok',
      app: 'Dancheong Decoded',
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    }
  );
}
