import {cp,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
const require=createRequire(import.meta.url),source=join(dirname(require.resolve('katex/package.json')),'dist');
await mkdir(new URL('../dist/vendor/katex/',import.meta.url),{recursive:true});await cp(source,new URL('../dist/vendor/katex/',import.meta.url),{recursive:true});
