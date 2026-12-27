import type { FileChange } from '@shared/types';

export interface FileTreeNode {
  id: string;
  name: string;
  isFolder: boolean;
  depth: number;
  children?: FileTreeNode[];
  fileChange?: FileChange;
}

export function getDescendantFilePaths(node: FileTreeNode): string[] {
  const paths: string[] = [];
  const collect = (n: FileTreeNode) => {
    if (!n.isFolder && n.fileChange) {
      paths.push(n.fileChange.path);
    }
    n.children?.forEach(collect);
  };
  collect(node);
  return paths;
}

/** Git lists a wholly untracked folder as one entry whose path ends in a slash: `newdir/`. */
export function isUntrackedFolderPath(path: string): boolean {
  return path.endsWith('/');
}

/** Splits a path into folder names and a leaf name. An untracked folder is a leaf that keeps its slash. */
function splitPath(path: string): { folders: string[]; leaf: string } {
  const leafEnd = isUntrackedFolderPath(path) ? path.length - 1 : path.length;
  const folders = path.slice(0, leafEnd).split('/');
  const leaf = folders.pop()! + path.slice(leafEnd);
  return { folders, leaf };
}

/**
 * Builds a hierarchical file tree from a flat array of FileChange objects.
 * Applies folder compaction: single-child intermediate folders are merged
 * into one node (e.g., `src/components/ui/` as a single folder node).
 * Sorts folders first (alphabetical), then files (alphabetical).
 */
export function buildFileTree(files: FileChange[]): FileTreeNode[] {
  const root: Map<string, IntermediateNode> = new Map();

  for (const file of files) {
    const { folders, leaf } = splitPath(file.path);
    let currentLevel = root;

    for (const segment of folders) {
      if (!currentLevel.has(segment)) {
        currentLevel.set(segment, { children: new Map(), files: [] });
      }
      currentLevel = currentLevel.get(segment)!.children;
    }

    if (!currentLevel.has(leaf)) {
      currentLevel.set(leaf, { children: new Map(), files: [] });
    }
    currentLevel.get(leaf)!.files.push(file);
  }

  return buildNodes(root, 0, '');
}

interface IntermediateNode {
  children: Map<string, IntermediateNode>;
  files: FileChange[];
}

function buildNodes(level: Map<string, IntermediateNode>, depth: number, parentPath: string): FileTreeNode[] {
  const folders: FileTreeNode[] = [];
  const fileNodes: FileTreeNode[] = [];

  for (const [name, node] of level) {
    const isFile = node.files.length > 0 && node.children.size === 0;

    if (isFile) {
      for (const file of node.files) {
        fileNodes.push({
          id: file.path,
          name,
          isFolder: false,
          depth,
          fileChange: file,
        });
      }
    } else if (node.children.size > 0) {
      const compacted = compactFolder(name, node, depth, parentPath);
      folders.push(compacted);
    }
  }

  folders.sort((a, b) => a.name.localeCompare(b.name));
  fileNodes.sort((a, b) => a.name.localeCompare(b.name));

  return [...folders, ...fileNodes];
}

/**
 * Compacts single-child intermediate folders into one node.
 * e.g., src/ -> components/ -> ui/ with only a child folder buttons/
 * becomes a single node "src/components/ui/buttons/"
 */
function compactFolder(name: string, node: IntermediateNode, depth: number, parentPath: string): FileTreeNode {
  const compactedSegments: string[] = [name];
  let compactedName = name;
  let current = node;

  // Compact while: single child folder, no direct files
  while (
    current.children.size === 1 &&
    current.files.length === 0
  ) {
    const [childName, childNode] = current.children.entries().next().value!;
    // Only compact if the child is also a folder (has children or no files)
    if (childNode.files.length > 0 && childNode.children.size === 0) {
      break; // Child is a file, stop compacting
    }
    compactedSegments.push(childName);
    compactedName += '/' + childName;
    current = childNode;
  }

  const compactedPath = parentPath
    ? `${parentPath}/${compactedSegments.join('/')}`
    : compactedSegments.join('/');

  const children = buildNodes(current.children, depth + 1, compactedPath);

  // Add any files directly in this folder
  for (const file of current.files) {
    const fileName = file.path.split('/').pop() || file.path;
    children.push({
      id: file.path,
      name: fileName,
      isFolder: false,
      depth: depth + 1,
      fileChange: file,
    });
  }

  // Sort children: folders first, then files
  children.sort((a, b) => {
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  return {
    id: compactedPath,
    name: compactedName,
    isFolder: true,
    depth,
    children,
  };
}
