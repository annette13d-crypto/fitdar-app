/*
 * The partners' dashboard on the website: the screens of the app, with the same App.tsx and src/ behind them.
 * Writes website/partners/{index.html,bridge.js,native.js}. The deployment adds the screens and fonts from prototype/.
 *
 * Run after every change to App.tsx, src/ or prototype/:  npm --prefix web ci && node web/build.js
 */
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const esbuild = require('esbuild');

const root = path.join(__dirname, '..');
const out = path.join(root, 'website', 'partners');
const here = (file) => path.join(__dirname, file);

const NATIVE = /^(react-native|react-native-webview|expo-[\w-]+|@react-native-async-storage\/async-storage)$/;
const forTheWeb = {
  name: 'for-the-web',
  setup(build) {
    build.onResolve({ filter: NATIVE }, () => ({ path: here('native.js') }));
    build.onResolve({ filter: /\/(PlacesMap|Scanner|screens)$/ }, () => ({ path: here('native.js') }));
    build.onResolve({ filter: /\/wearables$/ }, () => ({ path: here('wearables.js') }));
    build.onResolve({ filter: /^\.\/redirect$/ }, () => ({ path: here('redirect.js') }));
    build.onResolve({ filter: /^react$/ }, () => ({ path: require.resolve('preact/hooks') }));
    build.onResolve({ filter: /^react\/jsx-runtime$/ }, () => ({ path: require.resolve('preact/jsx-runtime') }));
  },
};

execFileSync(process.execPath, [path.join(root, 'scripts', 'build-screens.js')], { stdio: 'inherit' });
fs.mkdirSync(out, { recursive: true });
esbuild
  .build({
    entryPoints: [here('index.js')],
    outfile: path.join(out, 'native.js'),
    bundle: true,
    minify: true,
    format: 'iife',
    target: 'es2022',
    jsx: 'automatic',
    legalComments: 'none',
    plugins: [forTheWeb],
  })
  .then(({ warnings }) => {
    if (warnings.length) throw new Error('Something the app uses is missing in web/native.js');
    fs.copyFileSync(here('bridge.js'), path.join(out, 'bridge.js'));
    const page = fs.readFileSync(path.join(root, 'web-preview', 'index.html'), 'utf8');
    const swap = (text, from, to) => {
      if (!text.includes(from)) throw new Error(`web-preview/index.html changed: "${from}" not found`);
      return text.replace(from, () => to);
    };
    let html = page.replace(/<link rel="manifest"[^>]*>\n?/, '').replace(/<script>if\('serviceWorker'[^\n]*\n/, '');
    html = html.replaceAll('href="icon-180.png"', 'href="/favicon.png"');
    html = swap(html, '<title>Fitdar</title>', '<title>Fitdar לשותפים</title>\n<base href="/partners/">\n<meta name="robots" content="noindex">');
    html = swap(html, '<script src="i18n.js">', '<script src="bridge.js"></script>\n<script src="i18n.js">');
    html = swap(html, '<script src="app.js"></script>', '<script src="app.js"></script>\n<script src="native.js"></script>');
    fs.writeFileSync(path.join(out, 'index.html'), html);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
