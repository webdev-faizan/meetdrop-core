import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import { dts } from 'rollup-plugin-dts';
import postcss from 'rollup-plugin-postcss';
import postcssImport from 'postcss-import';
import postcssUrl from 'postcss-url';
import url from '@rollup/plugin-url';
import { readFileSync } from 'fs';

/**
 * Library build — only needed to publish to npm.
 * The app (yarn dev / yarn build) imports @meetdrop/* straight from src/.
 *
 *   yarn build:lib  →  dist-lib/core, dist-lib/react-ui  (each ready for `npm publish`)
 */

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const tsconfig = './tsconfig.lib.json';

const libraries = [
  {
    name: '@meetdrop/core',
    folder: 'core',
    description: 'Framework-agnostic utilities for MeetDrop',
    dependencies: {},
    peerDependencies: {},
    sideEffects: false,
  },
  {
    name: '@meetdrop/react-ui',
    folder: 'ui',
    description: 'React component library for MeetDrop',
    dependencies: { '@meetdrop/core': `^${version}` },
    peerDependencies: { react: '>=19', 'react-dom': '>=19' },
    sideEffects: ['**/*.css'],
  },
];

/** Writes package.json + README.md next to the build so the folder can be published. */
const packageFiles = lib => ({
  name: 'package-files',
  generateBundle() {
    const manifest = {
      name: lib.name,
      version,
      description: lib.description,
      type: 'module',
      main: 'index.cjs',
      module: 'index.js',
      types: 'index.d.ts',
      exports: {
        '.': { types: './index.d.ts', import: './index.js', require: './index.cjs' },
      },
      sideEffects: lib.sideEffects,
      dependencies: lib.dependencies,
      peerDependencies: lib.peerDependencies,
      publishConfig: { access: 'public' },
      license: 'MIT',
    };
    this.emitFile({ type: 'asset', fileName: 'package.json', source: `${JSON.stringify(manifest, null, 2)}\n` });
    this.emitFile({ type: 'asset', fileName: 'README.md', source: readFileSync(`src/${lib.folder}/README.md`, 'utf8') });
  },
});

export default libraries.flatMap(lib => {
  const input = `src/${lib.folder}/index.ts`;
  const outDir = `dist-lib/${lib.name.split('/')[1]}`;
  const externalNames = [
    ...Object.keys(lib.dependencies),
    ...Object.keys(lib.peerDependencies),
    'react/jsx-runtime',
  ];
  const isExternal = id => externalNames.some(name => id === name || id.startsWith(`${name}/`));

  return [
    {
      input,
      output: [
        { file: `${outDir}/index.cjs`, format: 'cjs', sourcemap: true, exports: 'named' },
        { file: `${outDir}/index.js`, format: 'esm', sourcemap: true },
      ],
      plugins: [
        resolve({ extensions: ['.js', '.jsx', '.ts', '.tsx'], dedupe: ['react', 'react-dom'] }),
        commonjs(),
        // Inline images imported from JS/TS (e.g. avatar SVGs) as data URIs
        url({ include: ['**/*.svg', '**/*.png', '**/*.jpg', '**/*.webp'], limit: Infinity }),
        typescript({ tsconfig, outDir, declaration: false, declarationDir: undefined, noEmitOnError: false }),
        // Inline images (wallpapers) used in CSS so the published package is self-contained
        postcss({ plugins: [postcssImport(), postcssUrl({ url: 'inline', maxSize: 50, fallback: 'copy' })], autoModules: true }),
        terser(),
      ],
      external: isExternal,
    },
    {
      input,
      output: [{ file: `${outDir}/index.d.ts`, format: 'esm' }],
      plugins: [dts({ tsconfig }), packageFiles(lib)],
      external: id => isExternal(id) || /\.(css|scss|less|svg|png|jpe?g|webp)$/.test(id),
    },
  ];
});
