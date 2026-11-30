import PageHero from '../components/ui/PageHero.jsx';
import NextPageCta from '../components/ui/NextPageCta.jsx';
import MaskedHeading from '../components/animations/MaskedHeading.jsx';

export default function PharmixoPage() {
  return (
    <div className="w-full relative z-10 flex flex-col">
      <PageHero
        eyebrowNum="04.C"
        eyebrowText="PHARMACY NETWORK"
        title="Pharmixo: GPS-Verified Dispensation &"
        highlight="Inventory AI."
        description="Integrated hospital and retail pharmacy operations portal. Unifying cryptographic e-prescription fulfillment, generic substitution bio-equivalence checks, batch expiry tracking, and temperature-controlled delivery."
        primaryCtaText="Inspect Architecture"
        primaryCtaLink="/architecture"
        secondaryCtaText="Connect In-House Pharmacy"
        secondaryCtaLink="/concierge"
        pageId="pharmixo"
      />

      {/* Lavender-White Bento Section */}
      <section className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-24">
        <div className="w-full max-w-[1260px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-amber-700 block font-semibold">
              CLOSED-LOOP MEDICATION DISPENSATION
            </span>
            <MaskedHeading
              as="h2"
              title="Eliminating Counter Errors &"
              highlight="Prescription Fraud."
              highlightClass="grad-serif-light"
              className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
            />
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Pharmixo bridges the clinic desk directly with the pharmacy checkout counter. Prescriptions signed by verified doctors in Panacea sync automatically to the pharmacist terminal with barcode verification before pills leave the shelf.
            </p>
          </div>

          {/* Telemetry Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 reveal-stagger">
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-amber-700">100%</span>
              <p className="text-xs text-slate-600 mt-1">Signed e-Rx Hash</p>
            </div>
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-purple-700">2D Scan</span>
              <p className="text-xs text-slate-600 mt-1">Batch &amp; Expiry Control</p>
            </div>
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-emerald-700">+4.0°C</span>
              <p className="text-xs text-slate-600 mt-1">Cold-Chain Telemetry</p>
            </div>
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-[#120724]">GPS Live</span>
              <p className="text-xs text-slate-600 mt-1">Ward &amp; Home Dispatch</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-stagger">
            <div className="bento-light-card p-8 rounded-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-mono uppercase font-semibold">
                SYSTEM 01 · BATCH INTEGRITY
              </span>
              <h3 className="font-display text-xl font-bold text-[#120724]">
                Barcode Expiry &amp; Lot Control
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Scans 2D DataMatrix barcodes on medicine strips to ensure near-expiry drugs are never dispensed to patients, automatically routing them to return queues.
              </p>
            </div>

            <div className="bento-light-card p-8 rounded-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-mono uppercase font-semibold">
                SYSTEM 02 · GENERIC BIO-EQUIVALENCE
              </span>
              <h3 className="font-display text-xl font-bold text-[#120724]">
                Generic Substitution Engine
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Offers pharmacopeia-approved affordable generic equivalents when prescribed branded medications are out of stock, lowering out-of-pocket patient costs.
              </p>
            </div>

            <div className="bento-light-card p-8 rounded-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-mono uppercase font-semibold">
                SYSTEM 03 · DISPATCH TELEMETRY
              </span>
              <h3 className="font-display text-xl font-bold text-[#120724]">
                GPS Verified Home Delivery
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Coordinates hospital pharmacy couriers with real-time GPS tracking and cold-chain temperature verification for insulin and biologicals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <NextPageCta
        nextNum="04.D"
        nextLabel="PulsePort"
        title="PulsePort Biometric & Continuous Wearables"
        description="Inspect facial biometric patient registration terminals and 24/7 post-discharge ambulatory monitoring."
        link="/pulseport"
      />
    </div>
  );
}
