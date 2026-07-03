import avatar from "@/assets/testimonial-avatar.jpg";

const Manifesto = () => {
  return (
    <section className="py-24 md:py-32 bg-ink text-paper">
      <div className="max-w-[820px] mx-auto px-6 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-paper/10 border border-paper/15 text-[12px] text-paper/70 mb-8">Testimonianza</span>
        <img src={avatar} alt="Cliente Allocca" className="w-20 h-20 rounded-full object-cover mx-auto mb-8 ring-4 ring-paper/10" loading="lazy" width={512} height={512} />
        <blockquote className="font-display font-medium text-paper mb-8" style={{ fontSize: "clamp(22px, 2.6vw, 32px)", lineHeight: 1.3, letterSpacing: "-0.02em" }}>
          "In sei mesi siamo passati da agenzie che vendevano ore a un <em className="not-italic font-display italic text-accent">sistema che vende clienti</em>. Per la prima volta capisco esattamente dove va ogni euro di marketing."
        </blockquote>
        <p className="text-[14px] text-paper font-medium">Laura Bianchi</p>
        <p className="text-[13px] text-paper/60">Head of Growth · SaaS B2B</p>
      </div>
    </section>
  );
};

export default Manifesto;