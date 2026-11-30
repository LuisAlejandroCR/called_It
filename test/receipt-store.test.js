import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { saveReceipts } from '../src/receipt-store.js';

test('exports receipts and refuses to overwrite existing evidence', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'called-it-'));
  try {
    const path = join(dir, 'receipts.json');
    const receipts = [{ id: 'one', state: 'canceled', receipt: { result: 'UNKNOWN' } }];
    await saveReceipts(path, receipts);
    assert.deepEqual(JSON.parse(await readFile(path, 'utf8')), receipts);
    await assert.rejects(saveReceipts(path, []), { code: 'EEXIST' });
    assert.deepEqual(JSON.parse(await readFile(path, 'utf8')), receipts);
  } finally { await rm(dir, { recursive: true, force: true }); }
});
