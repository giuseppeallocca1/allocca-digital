const partners = [
  { name: "Farmacia Nazionale",        src: "/partners/logo-farmacia-nazionale.png" },
  { name: "Antiche Tradizioni Pastaie", src: "/partners/logo-pastaie.png" },
  { name: "Ipnotica",                  src: "/partners/logo-ipnotica.png" },
  { name: "de-Pura",                   src: "/partners/logo-de-pura.png" },
  { name: "Startup Geeks",             src: "/partners/logo-startup-geeks.png" },
  { name: "Optivia",                   src: "/partners/logo-optivia.jpg" },
  { name: "Aquenza",                   src: "/partners/logo-aquenza.jpg" },
];

const Clients = () => {
  const sequence = [...partners, ...partners];

  return (
    <section className="py-20 border-t border-ink/10 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 mb-10">
        <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium text-center">
          Alcuni dei partner che hanno scelto Allocca Digital
        </p>
      </div>

      <div
        className="flex gap-16 whitespace-nowrap"
        style={{ animation: "marquee 36s linear infinite" }}
      >
        {sequence.map((p, i) => (
          <div
            key={i}
            className="inline-flex items-center justify-center flex-shrink-0 h-14 px-4 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
            title={p.name}
          >
            <img
              src={p.src}
              alt={p.name}
              className="max-h-full max-w-[160px] w-auto object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Clients;
