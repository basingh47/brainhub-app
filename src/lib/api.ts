const API_URL = process.env.EXPO_PUBLIC_API_URL;
const TIMEOUT_MS = 15_000;

// "message" can be shown to the user. "status" is the HTTP code, or 0 when there was no answer.
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

type Options = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: object;
  token?: string;
};

// Calls the Laravel API: const user = await api<User>('/user', { token });
export async function api<T>(path: string, { method = 'GET', body, token }: Options = {}): Promise<T> {
  if (!API_URL) {
    throw new ApiError('The API address is missing (EXPO_PUBLIC_API_URL).', 0);
  }

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let status: number;
  let text: string;
  try {
    const response = await fetch(API_URL + path, {
      method,
      headers,
      body: body && JSON.stringify(body),
      signal: controller.signal,
    });
    status = response.status;
    text = await response.text();
  } catch {
    throw new ApiError('Cannot reach BrainHub. Check your internet connection.', 0);
  } finally {
    clearTimeout(timer);
  }

  if (status < 200 || status >= 300) {
    throw new ApiError(errorMessage(status, text), status);
  }

  // 204 (logout, delete) has no content
  return (text ? JSON.parse(text) : undefined) as T;
}

function errorMessage(status: number, text: string) {
  if (status === 429) return 'Too many tries. Wait a minute and try again.';

  // Laravel explains validation errors itself, e.g. "Email or password is wrong."
  if (status === 422) {
    try {
      return String(JSON.parse(text).message);
    } catch {
      // Not JSON: use the general message below
    }
  }
  return 'Something went wrong. Please try again.';
}
