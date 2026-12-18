const root = new URL("../out/", import.meta.url);
const port = Number(Deno.env.get("PORT") ?? 3000);
const basePath = Deno.env.get("NEXT_PUBLIC_BASE_PATH") ?? "";

const contentTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

try {
  await Deno.stat(root);
} catch {
  console.error("out/ is missing. Run `deno task build` first.");
  Deno.exit(1);
}

function fileFor(pathname: string): URL | null {
  let path = pathname;
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) {
    path = path.slice(basePath.length) || "/";
  }
  try {
    path = decodeURIComponent(path);
  } catch {
    return null;
  }
  if (path.includes("\0")) return null;

  const target = path.endsWith("/") ? `${path}index.html` : path;
  const file = new URL(`.${target}`, root);
  return file.pathname.startsWith(root.pathname) ? file : null;
}

function typeFor(pathname: string): string {
  const match = pathname.match(/\.[a-z0-9]+$/i);
  return (match && contentTypes[match[0].toLowerCase()]) ?? "application/octet-stream";
}

console.log(`Serving out/ at http://localhost:${port}${basePath}/`);

Deno.serve({ port }, async (request) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const file = fileFor(new URL(request.url).pathname);
  if (!file) return new Response("Not Found", { status: 404 });

  try {
    const body = await Deno.readFile(file);
    return new Response(request.method === "HEAD" ? null : body, {
      headers: {
        "content-type": typeFor(file.pathname),
        "cache-control": "no-cache",
      },
    });
  } catch {
    try {
      const body = await Deno.readFile(new URL("404.html", root));
      return new Response(request.method === "HEAD" ? null : body, {
        status: 404,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    } catch {
      return new Response("Not Found", { status: 404 });
    }
  }
});
