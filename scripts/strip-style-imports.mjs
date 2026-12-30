/**
 * Post processes the generated declarations.
 *
 * 1. The side effect only style imports are removed — the styles are shipped
 *    as `dist/style.css` and the scss files are not part of the package.
 * 2. The relative specifiers get an explicit extension, otherwise they do not
 *    resolve with the `node16` module resolution.
 * 3. A CommonJS flavour of the declarations is generated next to the ESM one
 *    so that the `require` condition of the package does not point at an ESM
 *    declaration file.
 */
import {
  readdirSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  rmSync,
} from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const cjsDir = join(dist, 'cjs');

/**
 * @param {string} dir
 * @returns {string[]}
 */
const walk = (dir) => {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(path));
    else files.push(path);
  }
  return files;
};

/** The side effect only imports of a stylesheet. */
const STYLE_IMPORT = /^import\s+['"][^'"]+\.(?:s?css)['"];\r?\n/gm;

/** A relative import or export specifier. */
const RELATIVE_SPECIFIER = /(\bfrom\s*|\bimport\s*\(\s*)(['"])(\.[^'"]*)\2/g;

/**
 * @param {string} source
 * @param {string} extension
 */
const withExtension = (source, extension) =>
  source.replace(RELATIVE_SPECIFIER, (match, prefix, quote, specifier) => {
    if (/\.(?:js|cjs|mjs|json|css|scss)$/.test(specifier)) return match;
    return `${prefix}${quote}${specifier}${extension}${quote}`;
  });

rmSync(cjsDir, { recursive: true, force: true });

const declarations = walk(dist).filter(
  (file) => file.endsWith('.d.ts') && !file.startsWith(cjsDir)
);

let esm = 0;
let cjs = 0;

for (const file of declarations) {
  const source = readFileSync(file, 'utf8').replace(STYLE_IMPORT, '');

  writeFileSync(file, withExtension(source, '.js'));
  esm += 1;

  const target = join(
    cjsDir,
    relative(dist, file).replace(/\.d\.ts$/, '.d.cts')
  );
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, withExtension(source, '.cjs'));
  cjs += 1;
}

console.log(
  `prepared ${esm} esm and ${cjs} commonjs declaration file(s)`
);
