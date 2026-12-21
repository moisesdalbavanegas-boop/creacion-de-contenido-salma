import {bundle} from '@remotion/bundler';
import {selectComposition, renderStill} from '@remotion/renderer';
import path from 'path';
const [,, comp, outDir, ...ts] = process.argv;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const c = await selectComposition({serveUrl, id: comp, chromiumOptions:{gl:'swangle'}, browserExecutable:'/usr/bin/google-chrome'});
for (const t of ts) { const frame = Math.round(parseFloat(t)*30);
  await renderStill({serveUrl, composition:c, frame, output:`${outDir}/f${String(frame).padStart(4,'0')}.jpg`, imageFormat:'jpeg', jpegQuality:80, scale:0.3, chromiumOptions:{gl:'swangle'}, browserExecutable:'/usr/bin/google-chrome'}); }
console.log('ok');
