// Same-origin proxy: the browser only ever calls /api/*, and this server-side
// handler forwards the request to the real backend.
// BACKEND_URL has no NEXT_PUBLIC_ prefix, so it is never bundled into client code.
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

async function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const target =
    BACKEND_URL.replace(/\/$/, "") + pathname.replace(/^\/api/, "") + search;

  const headers = new Headers();
  for (const name of ["authorization", "content-type", "accept"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const hasBody = !["GET", "HEAD"].includes(request.method);

  try {
    const response = await fetch(target, {
      method: request.method,
      headers,
      body: hasBody ? await request.arrayBuffer() : undefined,
      cache: "no-store",
    });

    const responseHeaders = new Headers();
    for (const name of ["content-type", "content-disposition"]) {
      const value = response.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }

    return new Response(response.body, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("API proxy error:", error);
    return Response.json(
      { message: "Service unavailable. Please try again." },
      { status: 502 },
    );
  }
}

export {
  proxy as GET,
  proxy as POST,
  proxy as PUT,
  proxy as PATCH,
  proxy as DELETE,
};
