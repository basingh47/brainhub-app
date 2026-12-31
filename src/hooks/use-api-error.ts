import { useCallback, useState } from 'react';

import { useSession } from '@/features/auth/session';
import { ApiError } from '@/lib/api';

// The message to show when an API call fails. A token that no longer works goes back to the login screen.
export function useApiError() {
  const { logOut } = useSession();
  const [error, setError] = useState('');

  const handleError = useCallback(
    (e: unknown) => {
      if (e instanceof ApiError && e.status === 401) {
        logOut();
        return;
      }
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Please try again.');
    },
    [logOut],
  );

  return { error, setError, handleError };
}
