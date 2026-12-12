import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as vscode from 'vscode';
import { openWorkingTreeFile, resolveRepoFilePath } from '../openWorkingTreeFile.js';

vi.mock('vscode', () => ({
  Uri: { file: vi.fn((fsPath: string) => ({ scheme: 'file', fsPath })) },
  workspace: { openTextDocument: vi.fn() },
  window: { showTextDocument: vi.fn(), showWarningMessage: vi.fn() },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe('resolveRepoFilePath', () => {
  it('resolves a file inside the repository', () => {
    expect(resolveRepoFilePath('/repos/a', 'src/index.ts')).toBe('/repos/a/src/index.ts');
  });

  it.each(['..env', '..cache/a.txt'])('resolves %s, whose name only starts with two dots', (filePath) => {
    expect(resolveRepoFilePath('/repos/a', filePath)).toBe(`/repos/a/${filePath}`);
  });

  it.each(['..', '../b/secret.txt', '/etc/passwd', '.'])('refuses %s, which is not inside the repository', (filePath) => {
    expect(resolveRepoFilePath('/repos/a', filePath)).toBeUndefined();
  });
});

describe('openWorkingTreeFile', () => {
  it.each([true, false])('opens the file on disk with preview %s', async (preview) => {
    const document = {};
    vi.mocked(vscode.workspace.openTextDocument).mockResolvedValue(document as never);

    await openWorkingTreeFile('/repos/a', 'src/index.ts', { preview });

    expect(vscode.workspace.openTextDocument).toHaveBeenCalledWith({ scheme: 'file', fsPath: '/repos/a/src/index.ts' });
    expect(vscode.window.showTextDocument).toHaveBeenCalledWith(document, { preview });
  });

  it('says so when the file no longer exists', async () => {
    vi.mocked(vscode.workspace.openTextDocument).mockRejectedValue(new Error('not found'));

    await openWorkingTreeFile('/repos/a', 'gone.ts', { preview: false });

    expect(vscode.window.showTextDocument).not.toHaveBeenCalled();
    expect(vscode.window.showWarningMessage).toHaveBeenCalledWith(expect.stringContaining('gone.ts'));
  });
});
