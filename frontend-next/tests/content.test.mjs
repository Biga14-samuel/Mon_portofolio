import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('content/projects/soc-paness-it.json exists and has fr/en fields', () => {
  const filePath = path.join(process.cwd(), 'content', 'projects', 'soc-paness-it.json');
  assert.equal(fs.existsSync(filePath), true);

  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  assert.equal(typeof data.slug, 'string');
  assert.equal(typeof data.fr?.title, 'string');
  assert.equal(typeof data.en?.title, 'string');
  assert.ok(Array.isArray(data.tags) && data.tags.length > 0);
});

test('content/skills.json exists and is a non-empty array', () => {
  const filePath = path.join(process.cwd(), 'content', 'skills.json');
  assert.equal(fs.existsSync(filePath), true);

  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  assert.ok(Array.isArray(data) && data.length > 0);
});
