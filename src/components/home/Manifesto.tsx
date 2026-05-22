const Manifesto = () => {
  return (
    <section className="py-32 md:py-44 bg-paper-light text-center">
      <div className="max-w-[980px] mx-auto px-6">
        <div className="font-display font-light text-ink space-y-7" style={{ fontSize: "clamp(28px, 3.2vw, 44px)", lineHeight: 1.25, letterSpacing: "-0.02em" }}>
          <p>Le agenzie vendono ore. <em className="editorial-italic font-normal">Noi vendiamo clienti.</em></p>
          <p>I freelance vendono campagne. <em className="editorial-italic font-normal">Noi costruiamo sistemi.</em></p>
          <p>I report parlano di impressions. <em className="editorial-italic font-normal">I nostri parlano di fatturato.</em></p>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;