const fs = require('fs');
const path = require('path');

process.env.BABEL_ENV = 'production';
require('@babel/register')({
  extensions: ['.js', '.jsx'],
  presets: [
    [require.resolve('@babel/preset-env'), { targets: { node: 'current' } }],
    [require.resolve('@babel/preset-react'), { runtime: 'automatic' }],
  ],
  ignore: [/node_modules/],
  cache: false,
});

const buildDir = path.resolve(process.env.BUILD_PATH || 'build');
const manifest = JSON.parse(fs.readFileSync(path.join(buildDir, 'asset-manifest.json'), 'utf8')).files;
const mediaTypes = { '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };
for (const [ext, mime] of Object.entries(mediaTypes)) {
  require.extensions[ext] = (module, filename) => {
    const key = 'static/media/' + path.basename(filename);
    if (manifest[key]) {
      module.exports = encodeURI(manifest[key]);
      return;
    }
    const data = fs.readFileSync(filename);
    module.exports = 'data:' + mime + ';base64,' + data.toString('base64');
  };
}
require.extensions['.css'] = () => {};

const React = require('react');
const { renderToString } = require('react-dom/server');
const App = require('../src/App').default;
const { featuredProjects } = require('../src/pages/Gallery');
const templatePath = path.join(buildDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');
const origin = 'https://www.sushantgautam347.com.np';
const escapeHtml = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const pages = [
  { url: '/', title: 'Sushant Gautam | Aspiring AI Engineer', description: 'Applied machine learning, Nepali language tools, document processing, and full-stack development.' },
  ...featuredProjects.map(({ caseStudy, image }) => ({
    url: '/projects/' + caseStudy.name.toLowerCase().replaceAll(' ', '-') + '/',
    title: caseStudy.name + ' | Sushant Gautam',
    description: caseStudy.summary,
    image: image.startsWith('/') ? origin + image : origin + '/logo.png',
  })),
  { url: '/archive/projects/', title: 'Project archive | Sushant Gautam', description: 'Explore Sushant Gautam’s applications, machine learning projects, and games.' },
  { url: '/archive/certificates/', title: 'Certificates | Sushant Gautam', description: 'Explore Sushant Gautam’s AI, machine learning, and software certificates.' },
];

for (const page of pages) {
  const markup = renderToString(React.createElement(App, { initialPath: page.url }));
  const canonical = origin + page.url;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const image = escapeHtml(page.image || origin + '/logo.png');
  const html = template
    .replace('<div id="root"></div>', '<div id="root">' + markup + '</div>')
    .replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, '$1' + description + '$2')
    .replace(/(<meta property="og:title" content=")[^"]*(")/, '$1' + title + '$2')
    .replace(/(<meta property="og:description" content=")[^"]*(")/, '$1' + description + '$2')
    .replace(/(<meta property="og:url" content=")[^"]*(")/, '$1' + canonical + '$2')
    .replace(/(<meta property="og:image" content=")[^"]*(")/, '$1' + image + '$2')
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, '$1' + image + '$2')
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, '$1' + title + '$2')
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, '$1' + description + '$2')
    .replace(/(<link rel="canonical" href=")[^"]*(")/, '$1' + canonical + '$2');
  if (html === template || !html.includes('id="root"><')) {
    throw new Error('Could not insert prerendered markup for ' + page.url);
  }
  const output = page.url === '/' ? templatePath : path.join(buildDir, page.url, 'index.html');
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, html);
  console.log('Prerendered ' + page.url);
}
