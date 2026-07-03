import { useEffect, useRef, useState } from "react";

type Props = {
  className?: string;
  minHeight?: number;
  title?: string;
  url?: string;
};

export const DEFAULT_FORM_URL = "https://api.alloccadigital.com/widget/form/nV5CYmwkpeOuiBjPKo6O";

const ExternalLeadForm = ({ className, minHeight = 560, title = "Form contatti", url = DEFAULT_FORM_URL }: Props) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [height, setHeight] = useState<number>(minHeight);
  const mountedAtRef = useRef<number>(performance.now());
  const loggedLoadRef = useRef(false);
  const loggedFirstHeightRef = useRef(false);

  useEffect(() => {
    const t = mountedAtRef.current;
    console.log(`[LeadForm] mount @ ${t.toFixed(0)}ms  url=${url}`);
  }, [url]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const data: any = e.data;
      if (!data) return;
      // LeadConnector form posts height updates
      if (typeof data === "object" && data.type === "hsFormCallback") return;
      const h = typeof data === "object" ? data.height || data.formHeight : undefined;
      if (typeof h === "number" && h > 0) {
        if (!loggedFirstHeightRef.current) {
          loggedFirstHeightRef.current = true;
          const dt = performance.now() - mountedAtRef.current;
          console.log(`[LeadForm] first height message after ${dt.toFixed(0)}ms (h=${h})`);
        }
        setHeight(Math.max(minHeight, h));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [minHeight]);

  return (
    <iframe
      ref={iframeRef}
      src={url}
      title={title}
      className={className}
      style={{ width: "100%", height, border: "none", display: "block" }}
      loading="eager"
      // @ts-expect-error - fetchpriority is a valid HTML attribute
      fetchpriority="high"
      onLoad={() => {
        if (loggedLoadRef.current) return;
        loggedLoadRef.current = true;
        const dt = performance.now() - mountedAtRef.current;
        console.log(`[LeadForm] iframe onLoad after ${dt.toFixed(0)}ms`);
      }}
    />
  );
};

export default ExternalLeadForm;