import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  demonstration,
  routeMetadata,
  siteUrl,
} from '../src/routeMetadata.js';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = path.join(projectRoot, 'dist');
const templatePath = path.join(distDirectory, 'index.html');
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

function renderRoute(template, route, metadata) {
  let rendered = renderMetadata(template, route, metadata);
  if (route === '/') {
    const stylesheetPattern = /<link\s+rel="stylesheet"\s+crossorigin\s+href="([^"]+\.css)">/i;
    const stylesheetMatch = rendered.match(stylesheetPattern);
    if (!stylesheetMatch) {
      throw new Error('Homepage stylesheet link missing from generated HTML.');
    }

    const stylesheetHref = stylesheetMatch[1];
    rendered = rendered.replace(
      stylesheetPattern,
      `<link rel="preload" as="style" href="${stylesheetHref}" crossorigin onload="this.onload=null;this.rel='stylesheet'" />\n    <noscript><link rel="stylesheet" href="${stylesheetHref}" /></noscript>`,
    );
    return rendered;
  }

  rendered = rendered.replace(
    /\s*<!-- STATIC_HOMEPAGE_SHELL_START -->[\s\S]*?<!-- STATIC_HOMEPAGE_SHELL_END -->/,
    '',
  );
  return rendered.replace(/\s*<style id="critical-homepage-styles">[\s\S]*?<\/style>/, '');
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
  const hasHomepageShell = generated.includes('id="static-homepage-shell"');
  if (hasHomepageShell !== (route === '/')) {
    throw new Error(`Homepage shell validation failed: ${route}`);
  }
  const hasCriticalStyles = generated.includes('id="critical-homepage-styles"');
  const hasDeferredStylesheet = generated.includes('rel="preload" as="style"');
  if (route === '/' && (!hasCriticalStyles || !hasDeferredStylesheet)) {
    throw new Error('Homepage critical CSS validation failed.');
  }
  if (route !== '/' && (hasCriticalStyles || hasDeferredStylesheet)) {
    throw new Error(`Non-homepage stylesheet validation failed: ${route}`);
  }
}

console.log(`Generated and validated ${registryRoutes.length} route metadata files.`);
