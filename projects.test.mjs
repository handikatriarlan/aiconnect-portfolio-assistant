import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchProjects } from './projects.mjs';

test('empty query returns all projects', () => {
  assert.equal(searchProjects({}).projects.length, 5);
});

test('keyword search finds the hospital API project', () => {
  const { projects } = searchProjects({ query: 'hospital' });
  assert.equal(projects.length, 1);
  assert.match(projects[0].name, /SIMRS/);
});

test('stack search ranks Laravel projects', () => {
  const { projects } = searchProjects({ query: 'Laravel' });
  assert.ok(projects.length >= 3);
  assert.ok(projects.every((p) => p.stack.includes('Laravel')));
});

test('unknown keyword returns nothing', () => {
  assert.equal(searchProjects({ query: 'blockchain' }).projects.length, 0);
});
