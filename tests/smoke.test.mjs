import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

describe('chs-livive-net repository checks', () => {
  it('has required entry and config files', () => {
    for (const rel of [
      'index.html',
      'CNAME',
      'README.md',
      'config/default.toml',
      'docker/Dockerfile',
      'docker/compose.yaml',
    ]) {
      assert.ok(existsSync(resolve(root, rel)), `Missing ${rel}`);
    }
  });

  it('index.html is valid HTML with chess app shell', () => {
    const html = readFileSync(resolve(root, 'index.html'), 'utf8');
    assert.match(html, /<!DOCTYPE html>/i);
    assert.match(html, /<html/i);
    assert.match(html, /<\/html>/i);
    assert.match(html, /chess/i);
  });

  it('CNAME points to chs.livive.net', () => {
    const cname = readFileSync(resolve(root, 'CNAME'), 'utf8').trim();
    assert.equal(cname, 'chs.livive.net');
  });
});
