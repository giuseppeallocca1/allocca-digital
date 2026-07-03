import { useEffect, useState } from "react";

type Props = {
  url: string;
  /** Delay in ms before mounting the hidden iframe (default 0 = immediate). */
  delay?: number;
};

/**
 * Renders a hidden iframe pointing to a LeadConnector form URL so the browser
 * warms DNS/TLS and caches the form document + assets while the user reads the
 * page. When the visible dialog opens later, the real iframe load is instant.
 */
const FormPrefetch = ({ url, delay = 0 }: Props) => {
  const [mount, setMount] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) return;
    const id = window.setTimeout(() => setMount(true), delay);
    return () => window.clearTimeout(id);
  }, [delay]);

  useEffect(() => {
    if (!mount) return;
    const t = performance.now();
    console.log(`[FormPrefetch] mounting hidden iframe @ ${t.toFixed(0)}ms  url=${url}`);
  }, [mount, url]);

  if (!mount) return null;

  return (
    <iframe
      src={url}
      title="prefetch"
      aria-hidden="true"
      tabIndex={-1}
      loading="eager"
      // @ts-expect-error - fetchpriority is a valid HTML attribute
      fetchpriority="high"
      style={{
        position: "absolute",
        width: 1,
        height: 1,
        opacity: 0,
        pointerEvents: "none",
        border: "none",
        left: -9999,
        top: -9999,
      }}
    />
  );
};

export default FormPrefetch;