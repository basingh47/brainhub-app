import { useCallback, useRef, useState } from 'react';

import { useSession } from '@/features/auth/session';
import { useApiError } from '@/hooks/use-api-error';
import { useRefreshOnOpen } from '@/hooks/use-refresh-on-open';
import { useUndoDelete } from '@/hooks/use-undo-delete';

// A list from the API: loading, refreshing, saving, errors, and delete with UNDO.
// getList and deleteItem must be functions from a feature API file, not made inside a component.
export function useApiList<Item extends { id: number }>(
  getList: (token?: string) => Promise<Item[]>,
  deleteItem: (id: number, token?: string) => Promise<void>,
) {
  const { token: savedToken } = useSession();
  const token = savedToken ?? undefined;

  const [items, setItems] = useState<Item[] | null>(null); // null = not loaded yet
  const { error, setError, handleError } = useApiError();
  const changes = useRef(0); // goes up on every saved change, so load() can spot an outdated list

  const load = useCallback(async () => {
    try {
      let before: number;
      let list: Item[];
      do {
        before = changes.current;
        list = await getList(token);
      } while (before !== changes.current); // something was saved meanwhile: ask again
      setItems(list);
      setError('');
    } catch (e) {
      handleError(e);
    }
  }, [getList, token, setError, handleError]);

  const sendDelete = useCallback((id: number) => deleteItem(id, token), [deleteItem, token]);
  const undo = useUndoDelete(sendDelete, handleError);

  // The list may have changed on the website. Leaving ends the UNDO time.
  useRefreshOnOpen(load, undo.sendDelete);

  // Changes the list on the screen only
  const change = (update: (list: Item[]) => Item[]) => setItems((list) => list && update(list));

  // Sends a change to the API, then puts the answer in the list. Returns true when it was saved.
  async function save<Saved>(send: (token?: string) => Promise<Saved>, update: (list: Item[], saved: Saved) => Item[]) {
    setError('');
    try {
      const saved = await send(token);
      changes.current++;
      change((list) => update(list, saved));
      if (!items) load(); // the first load failed or is still running: get the full list
      return true;
    } catch (e) {
      handleError(e);
      return false;
    }
  }

  function remove(id: number) {
    setError('');
    undo.deleteLater(id);
  }

  return {
    items: items && items.filter((item) => !undo.hiddenIds.includes(item.id)),
    error,
    canUndo: undo.canUndo,
    load,
    change,
    save,
    remove,
    sendDelete: undo.sendDelete, // ends the UNDO time now
    undoDelete: undo.undoDelete,
  };
}
