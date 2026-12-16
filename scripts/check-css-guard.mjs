// Impide que vuelva el cursor de texto en el sitio.
// La regla global vive en src/index.css; este control rechaza cualquier CSS o JSX
// que la contradiga. Corre con `npm run lint`.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../src/', import.meta.url).pathname;
const allowedFile = join(root, 'index.css');

const forbidden = [
    { re: /cursor\s*:\s*text\b/i, why: 'cursor: text muestra el cursor de texto' },
    { re: /cursor\s*:\s*auto\b/i, why: 'cursor: auto muestra el cursor de texto sobre el texto' },
    { re: /user-select\s*:\s*(text|auto|all)\b/i, why: 'usar la clase .selectable en lugar de user-select' },
    { re: /caret-color\s*:\s*(auto|(?!transparent)[a-z#])/i, why: 'el cursor parpadeante solo se permite en campos de formulario' },
    { re: /cursor\s*:\s*['"]text['"]/i, why: 'cursor de texto en estilos en línea' },
    { re: /userSelect\s*:\s*['"](text|auto|all)['"]/i, why: 'usar la clase .selectable en lugar de userSelect' },
    { re: /contentEditable/i, why: 'contentEditable muestra el cursor parpadeante' },
];

const walk = dir =>
    readdirSync(dir).flatMap(name => {
        const path = join(dir, name);
        return statSync(path).isDirectory() ? walk(path) : [path];
    });

const problems = [];

for (const file of walk(root)) {
    if (!/\.(css|jsx?)$/.test(file) || file === allowedFile) continue;
    readFileSync(file, 'utf8')
        .split('\n')
        .forEach((line, index) => {
            for (const rule of forbidden) {
                if (rule.re.test(line)) {
                    problems.push(`${relative(process.cwd(), file)}:${index + 1}  ${rule.why}\n    ${line.trim()}`);
                }
            }
        });
}

const base = readFileSync(allowedFile, 'utf8');
if (!/\*::after\s*\{\s*cursor:\s*default;\s*caret-color:\s*transparent;/.test(base) || !/user-select:\s*none/.test(base)) {
    problems.push('src/index.css  falta la regla global sin cursor de texto (ver comentario REGLA GLOBAL)');
}

if (problems.length) {
    console.error(`\n✖ Cursor de texto: ${problems.length} problema(s)\n\n${problems.join('\n')}\n`);
    process.exit(1);
}

console.log('✓ Sin cursor de texto en el sitio');
