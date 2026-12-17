import test from 'node:test';
import {LESSON_TOTAL, CURRICULUM_MODULES, ADVANCED_MODULES} from './expected-counts.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import worker from '../dist/server/index.js';
import { STUDY_BANK_SIZE } from './study-bank-size.mjs';

test('instalação serve a trilha completa, os índices e o acervo anterior com a rede desligada', async () => {
  const listeners = {}, storage = new Map();
  const cacheKey = input => new URL(typeof input === 'string' ? input : input.url, 'https://app.test').href;
  const cache = {
    addAll: async paths => {
      for (const path of paths) {
        const response = await worker.fetch(new Request(new URL(path, 'https://app.test')), {}, {});
        assert.equal(response.ok, true, `Recurso de instalação indisponível: ${path}`);
        storage.set(cacheKey(path), response);
      }
    },
    match: async key => storage.get(cacheKey(key))?.clone(),
  };
  const caches = { open: async () => cache, match: key => cache.match(key), keys: async () => [], delete: async () => true };
  const self = {
    location: { origin: 'https://app.test' },
    addEventListener: (name, handler) => { listeners[name] = handler; },
    skipWaiting: async () => {}, clients: { claim: async () => {} },
  };
  vm.runInNewContext(fs.readFileSync('public/sw.js', 'utf8'), {
    self, caches, URL, Response, fetch: async () => { throw new Error('offline'); },
  });
  let installed;
  listeners.install({ waitUntil: value => { installed = value; } });
  await installed;
  const assets = {};
  for (const path of ['/learning-path.json', '/learning-path-index.json', '/roadmap.json', '/roadmap-index.json', '/study-bank.json', '/bank.json']) {
    let result;
    listeners.fetch({ request: new Request('https://app.test' + path), respondWith: value => { result = value; } });
    const response = await result;
    assert.equal(response.status, 200, `Arquivo não disponível offline: ${path}`);
    assets[path] = await response.json();
  }
  assert.equal(assets['/learning-path.json'].schemaVersion, 2);
  assert.equal(assets['/learning-path.json'].modules.length, 35);
  assert.equal(assets['/learning-path.json'].modules.flatMap(module => module.lessons).length, LESSON_TOTAL);
  assert.equal(assets['/learning-path.json'].stages.length, 1);
  assert.equal(assets['/learning-path.json'].stages[0].title, 'Matemática');
  const helperPath=fs.readFileSync('public/sw.js','utf8').match(/'([^']*answer-shuffle\.js[^']*)'/)[1];
  let helper;listeners.fetch({request:new Request('https://app.test'+helperPath),respondWith:value=>helper=value});
  const helperResponse=await helper;assert.equal(helperResponse.status,200);assert.ok((await helperResponse.text()).includes('function fisherYates'));
  assert.equal(assets['/roadmap.json'].modules.flatMap(module => module.lessons).length, 98);
  assert.equal(assets['/study-bank.json'].length, STUDY_BANK_SIZE);
});
