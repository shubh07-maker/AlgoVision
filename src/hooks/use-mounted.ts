import { useEffect, useState } from "react";

/**
 * Returns true only after the component has mounted on the client.
 * Use to guard rendering of anything that depends on browser-only state
 * (like the resolved theme) so server and client markup match on first paint.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
