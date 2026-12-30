import { useCallback, useRef, useState } from 'react';

import { ApiError } from '@/lib/api';

const UNDO_MS = 5_000;

// Delete with UNDO. The API cannot restore anything, so the item is only hidden at first.
// The real delete is sent when UNDO is no longer possible.
// Wrap both functions in useCallback.
export function useUndoDelete(send: (id: number) => Promise<void>, onError: (e: unknown) => void) {
  const [hiddenIds, setHiddenIds] = useState<number[]>([]); // deleted here, maybe not on the server yet
  const [canUndo, setCanUndo] = useState(false);
  const pending = useRef<{ id: number; timer: ReturnType<typeof setTimeout> } | null>(null);

  // Ends the UNDO time and returns the id that was waiting
  const takePending = useCallback(() => {
    const current = pending.current;
    if (!current) return null;
    clearTimeout(current.timer);
    pending.current = null;
    setCanUndo(false);
    return current.id;
  }, []);

  const show = useCallback((id: number) => setHiddenIds((ids) => ids.filter((hidden) => hidden !== id)), []);

  const sendDelete = useCallback(async () => {
    const id = takePending();
    if (id === null) return;
    try {
      await send(id);
    } catch (e) {
      // 404 = already deleted, for example on the website
      if (e instanceof ApiError && e.status === 404) return;
      show(id);
      onError(e);
    }
  }, [takePending, show, send, onError]);

  function deleteLater(id: number) {
    sendDelete(); // only the last deleted item can be undone
    setHiddenIds((ids) => [...ids, id]);
    setCanUndo(true);
    pending.current = { id, timer: setTimeout(sendDelete, UNDO_MS) };
  }

  function undoDelete() {
    const id = takePending();
    if (id !== null) show(id);
  }

  return { hiddenIds, canUndo, deleteLater, undoDelete, sendDelete };
}
