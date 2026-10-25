import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pathToFileURL } from 'node:url';
import {
  demonstration,
  notFoundMetadata,
  routeMetadata,
  siteUrl,
} from '../src/routeMetadata.js';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = path.join(projectRoot, 'dist');
const templatePath = path.join(distDirectory, 'index.html');
const serverEntry = path.join(projectRoot, 'dist-server', 'entry-server.js');
const { render } = await import(pathToFileURL(serverEntry).href);
const sitemapPath = path.join(projectRoot, 'public', 'sitemap.xml');

function escapeAttribute(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceTag(html, selector, replacement) {
  const pattern = new RegExp(selector, 'i');
  if (!pattern.test(html)) {
    throw new Error(`Missing metadata tag: ${selector}`);
  }
  return html.replace(pattern, replacement);
}

function renderMetadata(template, route, metadata) {
  const canonical = `${siteUrl}${route === '/' ? '/' : route}`;
  const title = escapeAttribute(metadata.title);
  const description = escapeAttribute(metadata.description);
  const canonicalAttribute = escapeAttribute(canonical);
  let html = template;

  html = replaceTag(html, '<title>[^<]*</title>', `<title>${title}</title>`);
  html = replaceTag(
    html,
    '<meta\\s+name="description"\\s+content="[^"]*"\\s*/?>',
    `<meta name="description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    '<meta\\s+property="og:title"\\s+content="[^"]*"\\s*/?>',
    `<meta property="og:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    '<meta\\s+property="og:description"\\s+content="[^"]*"\\s*/?>',
    `<meta property="og:description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    '<meta\\s+property="og:url"\\s+content="[^"]*"\\s*/?>',
    `<meta property="og:url" content="${canonicalAttribute}" />`,
  );
  html = replaceTag(
    html,
    '<link\\s+rel="canonical"\\s+href="[^"]*"\\s*/?>',
    `<link rel="canonical" href="${canonicalAttribute}" />`,
  );
  html = replaceTag(
    html,
    '<meta\\s+name="twitter:title"\\s+content="[^"]*"\\s*/?>',
    `<meta name="twitter:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    '<meta\\s+name="twitter:description"\\s+content="[^"]*"\\s*/?>',
    `<meta name="twitter:description" content="${description}" />`,
  );

  if (!html.includes(demonstration)) {
    throw new Error(`Disclaimer missing from generated route: ${route}`);
  }

  return html;
}

const shellPattern = /\s*<!-- STATIC_HOMEPAGE_SHELL_START -->[\s\S]*?<!-- STATIC_HOMEPAGE_SHELL_END -->/;
const criticalStylePattern = /\s*<style id="critical-homepage-styles">[\s\S]*?<\/style>/;
const heroPreloadPattern = /\s*<link\s+rel="preload"[^>]*hero-surrey[^>]*\/>/g;
const jsonLdPattern = /<script type="application\/ld\+json">[\s\S]*?<\/script>/;

function stripShell(html) {
  return html.replace(shellPattern, '').replace(criticalStylePattern, '');
}

function injectBody(html, body) {
  const rootPattern = /<div id="root">\s*<\/div>/;
  if (!rootPattern.test(html)) {
    throw new Error('Empty root element not found in template.');
  }
  return html.replace(rootPattern, () => `<div id="root">${body}</div>`);
}

function jsonLdFor(route, metadata) {
  const url = `${siteUrl}${route === '/' ? '/' : route}`;
  const name = metadata.title.split(' | ')[0];
  const site = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'Highfield & Croft Residential',
    url: `${siteUrl}/`,
    description:
      'A fictional property concept for Guildford and Surrey. Demonstration Project — Concept created by VersaRange Digital.',
    inLanguage: 'en-GB',
  };
  if (route === '/') {
    return { '@context': 'https://schema.org', ...site };
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      site,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name,
        description: metadata.description,
        inLanguage: 'en-GB',
        isPartOf: { '@id': `${siteUrl}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
    ],
  };
}

function renderRoute(template, route, metadata) {
  let html = renderMetadata(stripShell(template), route, metadata);
  html = html.replace(
    jsonLdPattern,
    () =>
      `<script type="application/ld+json">\n${JSON.stringify(jsonLdFor(route, metadata), null, 2)}\n    </script>`,
  );
  if (route !== '/') {
    html = html.replace(heroPreloadPattern, '');
  }
  return injectBody(html, render(route));
}

function renderNotFound(template) {
  let html = stripShell(template);
  const title = escapeAttribute(notFoundMetadata.title);
  const description = escapeAttribute(notFoundMetadata.description);
  html = html
    .replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${description}" />\n    <meta name="robots" content="noindex" />`,
    )
    .replace(/\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, '')
    .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, '')
    .replace(jsonLdPattern, '')
    .replace(heroPreloadPattern, '');
  return injectBody(html, render('/__not-found'));
}

function sitemapRoutes(sitemap) {
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
    const url = new URL(match[1]);
    return url.pathname || '/';
  });
}

function routeDirectory(route) {
  return route === '/' ? distDirectory : path.join(distDirectory, route.slice(1));
}

const template = await readFile(templatePath, 'utf8');
const sitemap = await readFile(sitemapPath, 'utf8');
const sitemapRouteList = sitemapRoutes(sitemap);
const registryRoutes = Object.keys(routeMetadata);
const uniqueCanonicalUrls = new Set(
  registryRoutes.map((route) => `${siteUrl}${route === '/' ? '/' : route}`),
);
const uniqueTitles = new Set(registryRoutes.map((route) => routeMetadata[route].title));

if (registryRoutes.length !== uniqueCanonicalUrls.size) {
  throw new Error('Route metadata contains duplicate canonical URLs.');
}

if (registryRoutes.length !== uniqueTitles.size) {
  throw new Error('Route metadata contains duplicate titles.');
}

if (sitemapRouteList.length !== registryRoutes.length) {
  throw new Error('Sitemap and route metadata registry contain different route counts.');
}

for (const route of sitemapRouteList) {
  if (!routeMetadata[route]) {
    throw new Error(`Sitemap route missing from metadata registry: ${route}`);
  }
}

for (const route of registryRoutes) {
  if (!sitemapRouteList.includes(route)) {
    throw new Error(`Metadata route missing from sitemap: ${route}`);
  }

  const directory = routeDirectory(route);
  await mkdir(directory, { recursive: true });
  const outputPath = path.join(directory, 'index.html');
  await writeFile(outputPath, renderRoute(template, route, routeMetadata[route]));

  const generated = await readFile(outputPath, 'utf8');
  const expectedTitle = `<title>${escapeAttribute(routeMetadata[route].title)}</title>`;
  const expectedCanonical = `href="${escapeAttribute(`${siteUrl}${route === '/' ? '/' : route}`)}"`;
  if (!generated.includes(expectedTitle) || !generated.includes(expectedCanonical)) {
    throw new Error(`Generated metadata validation failed: ${route}`);
  }
  if (!generated.includes('<h1')) {
    throw new Error(`No <h1> in generated HTML: ${route}`);
  }
  if (generated.includes('id="static-homepage-shell"') || generated.includes('id="critical-homepage-styles"')) {
    throw new Error(`Old homepage shell still present: ${route}`);
  }
  if (!generated.includes(demonstration)) {
    throw new Error(`Disclaimer missing from page body: ${route}`);
  }
}

const notFoundHtml = renderNotFound(template);
if (!notFoundHtml.includes('noindex') || !notFoundHtml.includes('<h1')) {
  throw new Error('404 page validation failed.');
}
await writeFile(path.join(distDirectory, '404.html'), notFoundHtml);

console.log(`Generated and validated ${registryRoutes.length} prerendered routes plus 404.html.`);
