let pendingWriteRequests = 0;
const listeners = new Set();

function notifyListeners() {
  for (const listener of listeners) listener();
}

export function subscribeToApiRequests(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function hasPendingWriteRequests() {
  return pendingWriteRequests > 0;
}

export async function apiFetch(url, options = {}) {
  const method = (options.method ?? "GET").toUpperCase();
  const isApiRequest =
    typeof url === "string" &&
    new URL(url, window.location.origin).pathname.startsWith("/api/");
  const isWriteRequest =
    isApiRequest && !["GET", "HEAD", "OPTIONS"].includes(method);

  if (isWriteRequest) {
    pendingWriteRequests += 1;
    notifyListeners();
  }

  try {
    return await fetch(url, options);
  } finally {
    if (isWriteRequest) {
      pendingWriteRequests -= 1;
      notifyListeners();
    }
  }
}
