import { useEffect, useRef } from "react";

/**
 * Quando l'utente cambia tab/finestra, sostituisce title + favicon
 * per richiamare l'attenzione con "(1) Nuovo Messaggio".
 * Ripristina tutto al rientro sulla pagina.
 */
const NOTIFY_TITLE = "(1) Nuovo Messaggio";
const NOTIFY_FAVICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>
       <rect width='64' height='64' rx='14' fill='%23E8521A'/>
       <text x='50%' y='54%' text-anchor='middle' dominant-baseline='middle'
             font-family='Inter,Arial,sans-serif' font-weight='700' font-size='40' fill='white'>1</text>
     </svg>`
  );

const TabAwayNotifier = () => {
  const originalTitle = useRef<string>("");
  const originalIcons = useRef<{ el: HTMLLinkElement; href: string }[]>([]);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const swapTo = (title: string, iconHref: string | null) => {
      document.title = title;
      const links = Array.from(document.querySelectorAll<HTMLLinkElement>("link[rel*='icon']"));
      if (iconHref) {
        if (!originalIcons.current.length) {
          originalIcons.current = links.map((el) => ({ el, href: el.href }));
        }
        if (!links.length) {
          const link = document.createElement("link");
          link.rel = "icon";
          link.href = iconHref;
          document.head.appendChild(link);
        } else {
          links.forEach((l) => (l.href = iconHref));
        }
      } else {
        originalIcons.current.forEach(({ el, href }) => (el.href = href));
        originalIcons.current = [];
      }
    };

    const onVis = () => {
      if (document.hidden) {
        if (!originalTitle.current) originalTitle.current = document.title;
        let showNotify = true;
        swapTo(NOTIFY_TITLE, NOTIFY_FAVICON);
        if (intervalRef.current) window.clearInterval(intervalRef.current);
        intervalRef.current = window.setInterval(() => {
          showNotify = !showNotify;
          document.title = showNotify ? NOTIFY_TITLE : originalTitle.current;
        }, 1400);
      } else {
        if (intervalRef.current) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        if (originalTitle.current) {
          swapTo(originalTitle.current, null);
          originalTitle.current = "";
        }
      }
    };

    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  return null;
};

export default TabAwayNotifier;