import { useSyncExternalStore } from "react";
import {
  hasPendingWriteRequests,
  subscribeToApiRequests,
} from "./apiRequests";

export function ApiRequestProvider({ children }) {
  const pending = useSyncExternalStore(
    subscribeToApiRequests,
    hasPendingWriteRequests,
    () => false,
  );

  return (
    <fieldset
      disabled={pending}
      style={{ border: 0, margin: 0, minWidth: 0, padding: 0 }}
    >
      {children}
    </fieldset>
  );
}
