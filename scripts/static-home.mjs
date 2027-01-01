import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import ts from 'typescript';
import { parse, parseFragment, serialize } from 'parse5';

// Only this single static route can run without hydration. Revisit this
// optimization if adding client-side controls or Next.js navigation.
const path = 'out/index.html';
const page = parse(readFileSync(path, 'utf8'));
const html = page.childNodes.find((node) => node.tagName === 'html');
const head = html.childNodes.find((node) => node.tagName === 'head');
const body = html.childNodes.find((node) => node.tagName === 'body');

function attribute(node, name) {
  return node.attrs.find((attr) => attr.name === name)?.value;
}

function isRuntime(node) {
  if (node.tagName === 'link') {
    return (
      attribute(node, 'as') === 'script' &&
      attribute(node, 'href')?.startsWith('/_next/')
    );
  }
  return (
    node.tagName === 'script' &&
    (attribute(node, 'src')?.startsWith('/_next/') ||
      attribute(node, 'id') === '_R_' ||
      node.childNodes[0]?.value.includes('self.__next_f'))
  );
}

function version(url) {
  const digest = createHash('sha256')
    .update(readFileSync('out' + url))
    .digest('hex');
  return url + '?v=' + digest.slice(0, 16);
}

function optimize(parent) {
  parent.childNodes = parent.childNodes.filter((node) => !isRuntime(node));
  for (const node of parent.childNodes) {
    if (node.tagName === 'source') {
      const set = node.attrs.find((attr) => attr.name === 'srcset');
      if (set)
        set.value = set.value.replace(/\/screenshots\/[\w.-]+\.webp/g, version);
    }
    if (node.childNodes) optimize(node);
  }
}

optimize(page);

const particles = ts.transpileModule(
  readFileSync('app/components/particles.ts', 'utf8'),
  {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      removeComments: true,
    },
  }
).outputText;

head.childNodes.push(
  ...parseFragment('<link rel="icon" href="' + version('/favicon.ico') + '">')
    .childNodes
);
body.childNodes.push(
  ...parseFragment(
    '<script type="module">' +
      particles +
      '\nstartParticles(document.getElementById("particles"));</script>'
  ).childNodes
);

const output = serialize(page);
if (
  !output.includes('id="particles"') ||
  output.includes('src="/_next/') ||
  output.includes('rel="stylesheet"')
) {
  throw new Error(
    'Unexpected homepage markup. Check static export assumptions.'
  );
}
writeFileSync(path, output);
