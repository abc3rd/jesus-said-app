// THRONED home: throned.omegaui.com/ serves the Hope and Humor app,
// while Jesus Said domains serve the Jesus Said daily foundation page.
export default function middleware(request) {
  const url = new URL(request.url);
  const host = request.headers.get('host') || url.hostname;
  if (host === 'throned.omegaui.com' && url.pathname === '/') {
    url.pathname = '/hope-and-humor.html';
    return new Response(null, { headers: { 'x-middleware-rewrite': url.toString() } });
  }
}

export const config = { matcher: '/' };
