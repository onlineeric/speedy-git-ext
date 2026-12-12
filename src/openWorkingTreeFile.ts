import * as path from 'path';
import * as vscode from 'vscode';

/** Absolute path of a repo-relative file, or undefined when it would fall outside the repository. */
export function resolveRepoFilePath(repoPath: string, filePath: string): string | undefined {
  const resolvedPath = path.resolve(repoPath, filePath);
  const relativePath = path.relative(repoPath, resolvedPath);
  const isOutsideRepo = !relativePath || relativePath.startsWith('..') || path.isAbsolute(relativePath);
  return isOutsideRepo ? undefined : resolvedPath;
}

/**
 * Open and focus the editable file as it exists on disk now, or say that it cannot be opened.
 *
 * A `preview` tab takes over the group's existing preview tab. Pass `false` to
 * open a tab of its own, leaving every open editor in place.
 */
export async function openWorkingTreeFile(
  repoPath: string,
  filePath: string,
  { preview }: { preview: boolean },
): Promise<void> {
  const resolvedPath = resolveRepoFilePath(repoPath, filePath);
  if (!resolvedPath) return;

  try {
    const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(resolvedPath));
    await vscode.window.showTextDocument(doc, { preview });
  } catch {
    vscode.window.showWarningMessage(`Could not open ${filePath} — it may not exist, or may not be a text file`);
  }
}
