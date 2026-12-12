import * as ContextMenu from '@radix-ui/react-context-menu';
import { useGraphStore } from '../stores/graphStore';
import { rpcClient } from '../rpc/rpcClient';
import { trackUiInteraction } from '../utils/telemetry';
import { MenuItem } from './MenuItem';
import { MenuContent } from './MenuContent';
import { NestedMenuBoundary } from './NestedMenuBoundary';

interface DateContextMenuProps {
  /** Unix timestamp (milliseconds) */
  committerDate: number;
  children: React.ReactNode;
}

/**
 * Context menu for Commit Date cells in the commit table. Only that column has
 * it: the date filter is git's own, which compares commit dates, so offering it
 * on an author date would filter by a date the user is not looking at.
 *
 * IMPORTANT: Same lazy-mount pattern as AuthorContextMenu — zero store
 * subscriptions at the wrapper level. See AuthorContextMenu.tsx for rationale.
 */
export function DateContextMenu({ committerDate, children }: DateContextMenuProps) {
  return (
    <NestedMenuBoundary>
      <ContextMenu.Root>
        <ContextMenu.Trigger asChild>{children}</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <MenuContent minWidth="min-w-[180px]">
            <DateFilterMenuItems committerDate={committerDate} />
          </MenuContent>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    </NestedMenuBoundary>
  );
}

/** Convert a Unix timestamp (milliseconds) to YYYY-MM-DD in local time. */
function toLocalDateString(timestamp: number): string {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Lazily mounted — only subscribes to the store when the menu is actually open. */
function DateFilterMenuItems({ committerDate }: { committerDate: number }) {
  const setFilters = useGraphStore((s) => s.setFilters);

  const datePortion = toLocalDateString(committerDate);

  const handleFilterFrom = () => {
    trackUiInteraction('dateMenu', 'filterFromDate');
    const afterDate = `${datePortion}T00:00:00`;
    setFilters({ afterDate });
    rpcClient.getCommits({ ...useGraphStore.getState().filters, afterDate });
  };

  const handleFilterTo = () => {
    trackUiInteraction('dateMenu', 'filterToDate');
    const beforeDate = `${datePortion}T23:59:59`;
    setFilters({ beforeDate });
    rpcClient.getCommits({ ...useGraphStore.getState().filters, beforeDate });
  };

  return (
    <>
      <MenuItem onSelect={handleFilterFrom}>Filter from this date</MenuItem>
      <MenuItem onSelect={handleFilterTo}>Filter to this date</MenuItem>
    </>
  );
}
