const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (character) => entities[character]);
}

export function renderGuide(guide) {
  const title = escapeHtml(guide.title);
  const description = escapeHtml(guide.description);
  const canonical = escapeHtml(`https://www.tailwindcssgradients.com${guide.canonicalPath}`);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} | Tailwind CSS Gradients</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:type" content="article" />
  <meta name="google-adsense-account" content="ca-pub-2249807673269908" />
  <link rel="icon" href="/gradient-icon.svg" type="image/svg+xml" />
  <script src="/portfolio-assets/appearance.js"></script>
  <link rel="stylesheet" href="/plus-ui-site.css" />
  <link rel="stylesheet" href="/portfolio-assets/portfolio.css" />
  <link rel="stylesheet" href="/gradient-theme/theme.css" />
  <script type="module" src="/gradient-theme/theme.js"></script>
  <script defer src="/plus-ui-site.js"></script>
  <script defer src="/portfolio-assets/portfolio.js"></script>
  <script async crossorigin="anonymous" src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2249807673269908"></script>
</head>
<body class="pui-guide-page portfolio-guide-page">
<header class="portfolio-scope portfolio-top"><nav aria-label="Tailwind CSS Gradients resources" class="portfolio-width portfolio-nav">
<a aria-label="Tailwind CSS Gradients home" class="portfolio-home" href="/"><img alt="" height="25" src="/gradient-icon.svg" width="25"/>Tailwind CSS Gradients</a>
<div data-gradient-theme=""></div><a class="portfolio-button" href="/">Open the gradient editor</a>
</nav></header>
<main class="portfolio-scope portfolio-shell">
  <div class="portfolio-width portfolio-grid portfolio-guide-grid">
    <div class="portfolio-content portfolio-legacy">
      <article class="pui-document portfolio-guide-article">
        <nav class="portfolio-breadcrumb" aria-label="Breadcrumb"><a href="/guides">All guides</a></nav>
        <h1>${title}</h1>
        <p class="pui-lead">${description}</p>
        ${guide.body}
        <div class="pui-related">
          <p>Written by <a href="https://www.plusuidesign.com/">Plus UI Design</a>.</p>
          <p><a href="/guides/">Explore the other guides</a> or <a href="/support/">get help with Tailwind CSS Gradients</a>.</p>
        </div>
      </article>
    </div>
<aside aria-label="Product resources" class="portfolio-sidebar">
<section class="portfolio-panel"><h2>Tailwind CSS Gradients</h2>
<p>Compose gradients and explore Tailwind CSS gradient code.</p><a class="portfolio-button" href="/">Open the gradient editor<svg aria-hidden="true" class="portfolio-icon" fill="none" height="16" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewBox="0 0 16 16" width="16"><path d="M4 8h10m-4-4 4 4-4 4"></path></svg></a></section>
<section class="portfolio-panel"><h2>Related tools</h2><ul class="portfolio-link-list"><li><a href="/tools">Browse all tools</a></li><li><a href="https://figma-to-tailwind-css.com/">Figma to Tailwind CSS</a></li><li><a href="https://svg-patterns.plusuidesign.com/">SVG Patterns</a></li></ul></section><a class="portfolio-panel portfolio-promo" href="https://variables.plusuidesign.com/" rel="noopener noreferrer" target="_blank"><img alt="" height="180" src="/portfolio-assets/variables-doc-designer.webp" width="360"/><strong>Variables Doc Designer</strong><span>Document Figma variables and share design token references with your team.</span></a>
<section class="portfolio-panel"><h2>Plus UI Design newsletter</h2>
<p>Get new design tools, plugin updates and practical guides.</p>
<form class="portfolio-newsletter" data-pui-newsletter="" data-source="f7502b16428ec5b28b9d87fa" method="post">
<label>Email address<input autocomplete="email" name="Email" required="" type="email"/></label>
<button class="portfolio-button portfolio-subscribe" type="submit">Subscribe</button>
<p aria-live="polite" role="status"></p>
</form><p><a href="https://www.plusuidesign.com/websites/#footer-newsletter-title">Newsletter signup page</a></p></section>
</aside>
  </div>
</main>
<footer aria-label="Plus UI Design links" class="portfolio-scope portfolio-footer">
<div class="portfolio-width portfolio-footer-grid">
<div><a class="portfolio-by" href="https://www.plusuidesign.com/"><img alt="" height="25" src="/portfolio-assets/plus-ui-logo.svg" width="25"/>By Plus UI Design</a>
<p><a href="https://buymeacoffee.com/plusuidesign">Buy us a coffee</a></p></div>
<div><h2>Tailwind CSS Gradients</h2><ul class="portfolio-link-list"><li><a href="/guides">Guides</a></li><li><a href="/tools">Tools</a></li><li><a href="https://github.com/keno-reloaded/tailwind-css-gradients">GitHub</a></li></ul></div>
<div><h2>Explore</h2><ul class="portfolio-link-list"><li><a href="https://figma-to-tailwind-css.com/">Figma to Tailwind CSS</a></li><li><a href="https://svg-patterns.plusuidesign.com/">SVG Patterns</a></li><li><a href="https://www.plusuidesign.com/websites/">Our websites</a></li><li><a href="https://www.plusuidesign.com/websites/#footer-newsletter-title">Newsletter</a></li></ul></div>
<div><h2>Follow Plus UI Design</h2><ul class="portfolio-link-list"><li><a href="https://www.instagram.com/plusuidesign/">Instagram</a></li><li><a href="https://www.pinterest.de/plusuidesign/">Pinterest</a></li><li><a href="https://x.com/plusuidesign">X</a></li><li><a href="https://www.facebook.com/plusuidesign">Facebook</a></li></ul></div>
<section class="portfolio-footer-signup" id="pui-newsletter"><h2>Plus UI Design newsletter</h2><form class="portfolio-newsletter" data-pui-newsletter="" data-source="f7502b16428ec5b28b9d87fa" method="post">
<label>Email address<input autocomplete="email" name="Email" required="" type="email"/></label>
<button class="portfolio-button portfolio-subscribe" type="submit">Subscribe</button>
<p aria-live="polite" role="status"></p>
</form></section>
<nav aria-label="Support and legal" class="resource-legal"><a href="/privacy/">Privacy</a><a href="/about/">About</a><a href="/support/">Support</a><a href="https://www.plusuidesign.com/terms-and-conditions/">Terms</a></nav></div>
</footer>
</body>
</html>`;
}
