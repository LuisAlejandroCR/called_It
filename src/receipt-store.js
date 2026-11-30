import { writeFile } from 'node:fs/promises';

// Create a new receipt export without overwriting an existing file.
export async function saveReceipts(path, receipts) {
  if (typeof path !== 'string' || !path.trim()) throw new Error('output path required');
  if (!Array.isArray(receipts)) throw new Error('receipts must be an array');
  await writeFile(path, JSON.stringify(receipts, null, 2) + '\n', { encoding: 'utf8', flag: 'wx', mode: 0o600 });
}
