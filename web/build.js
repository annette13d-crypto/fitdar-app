/*
 * The partners' dashboard on the website: the screens of the app, with the same App.tsx and src/ behind them.
 * Writes website/partners/{index.html,bridge.js,native.js} and the preview, {demo.html,demo.js}. The deployment adds the screens and fonts from prototype/.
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

const iphone = {
  css: `
.ios{position:fixed;inset:0;z-index:99;pointer-events:none;direction:ltr;font:600 17px/1 -apple-system,system-ui,sans-serif;color:#000}
.ios b{position:absolute;top:21px;left:52px;font-weight:600}
.ios i{position:absolute;top:11px;left:50%;width:124px;height:36px;margin-left:-62px;border-radius:20px;background:#000}
.ios svg{position:absolute;top:22px;right:30px;width:78px;height:14px}
.ios u{position:absolute;bottom:8px;left:50%;width:140px;height:5px;margin-left:-70px;border-radius:3px;background:#000}
`,
  bar: `<div class="ios" aria-hidden="true"><b>9:41</b><i></i><svg viewBox="0 0 78 14"><rect y="8" width="3" height="5" rx="1"/><rect x="5" y="6" width="3" height="7" rx="1"/><rect x="10" y="3" width="3" height="10" rx="1"/><rect x="15" width="3" height="13" rx="1"/><path d="M25 4.5a11 11 0 0 1 15 0M27.700 7.600a7 7 0 0 1 9.600 0M30.500 10.500a3 3 0 0 1 4 0" fill="none" stroke="#000" stroke-width="2"/><rect x="48.500" y=".5" width="24" height="12" rx="3.500" fill="none" stroke="#000" opacity=".4"/><rect x="50" y="2" width="21" height="9" rx="2"/><path d="M74 4.500v4a2 2 0 0 0 0-4" opacity=".4"/></svg><u></u></div>`,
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

    // The preview: the same screens in an iPhone, with room for its status bar and the line at the bottom.
    let demo = swap(html, '<script src="bridge.js">', '<script src="demo.js">');
    demo = swap(demo, '<script src="native.js"></script>', '');
    demo = demo.replaceAll('env(safe-area-inset-top)', '54px').replaceAll('env(safe-area-inset-bottom)', '30px');
    demo = swap(demo, '</style>', `${iphone.css}</style>`);
    demo = swap(demo, '<div class="stage">', `${iphone.bar}<div class="stage">`);
    fs.writeFileSync(path.join(out, 'demo.html'), demo);
    fs.copyFileSync(here('demo.js'), path.join(out, 'demo.js'));
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
