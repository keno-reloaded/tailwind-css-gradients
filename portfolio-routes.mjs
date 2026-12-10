import { existsSync } from "node:fs";
import { resolve, sep } from "node:path";
import { guides } from "./guides/content.mjs";
import { renderGuide } from "./guides/template.mjs";

function serveGuidePages(request, response, next) {
  const pathname = (request.url || "/").split("?", 1)[0];
  const slug = pathname.match(/^\/guides\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/)?.[1];
  if (!slug || !Object.hasOwn(guides, slug)) {
    next();
    return;
  }
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(renderGuide(guides[slug]));
}

function serveEditorialPages(root) {
  return (request, response, next) => {
    const [pathname, query] = (request.url || "/").split("?", 2);
    if (/^\/pricing(?:\/|$)/.test(pathname)) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Page not found");
      return;
    }
    if (/^\/(guides|tools)(\/|$)/.test(pathname)) {
      const index = resolve(root, "." + pathname, "index.html");
      if (index.startsWith(root + sep) && existsSync(index)) {
        request.url = pathname.replace(/\/$/, "") + "/index.html" + (query ? "?" + query : "");
      }
    }
    next();
  };
}

export default function editorialRoutes() {
  return {
    name: "portfolio-editorial-routes",
    configureServer(server) {
      server.middlewares.use(serveGuidePages);
      server.middlewares.use(serveEditorialPages(server.config.publicDir));
    },
    generateBundle() {
      for (const [slug, guide] of Object.entries(guides)) {
        this.emitFile({
          type: "asset",
          fileName: `guides/${slug}/index.html`,
          source: renderGuide(guide),
        });
      }
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveEditorialPages(resolve(server.config.root, server.config.build.outDir)));
    },
  };
}
