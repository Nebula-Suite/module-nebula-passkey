import esbuild from 'esbuild';

/**
 * nft-core's module asset registry links view/frontend/web/css/module.css as is, with no
 * minification step, so the minified output is COMMITTED. Edit css/module.css, then `npm run build`.
 */
await esbuild.build({
    entryPoints: ['css/module.css'],
    outfile: '../view/frontend/web/css/module.css',
    minify: true,
    legalComments: 'none',
    logLevel: 'info',
});
