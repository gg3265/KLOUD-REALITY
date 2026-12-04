import React from 'react';
import { Waves, Landmark, Sparkles, CheckCircle2, Compass } from 'lucide-react';

interface AlibaugReasonsSectionProps {
  compact?: boolean;
}

export const AlibaugReasonsSection: React.FC<AlibaugReasonsSectionProps> = ({ compact = false }) => {
  const plotCategories = [
    { name: 'Villa Classic', size: '1,500–1,800 sq. ft.' },
    { name: 'Villa Royale', size: '1,900–2,300 sq. ft.' },
    { name: 'Villa Grande', size: '2,300–5,000 sq. ft.' }
  ];

  const reason3Highlights = [
    '25 lifestyle amenities',
    'Swimming pool with cabana',
    'Mini golf',
    'Café',
    'Gymnasium',
    'Indoor games',
    'Library',
    'Coworking',
    'Pet area',
    'Senior citizens\' area',
    'Spa'
  ];

  return (
    <section className={compact ? 'space-y-8' : 'mb-20 space-y-10'}>
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400 mb-2">
          <Compass className="w-3.5 h-3.5 text-cyanBrand" />
          <span>ALIBAUG DESTINATION PERSPECTIVE • VEDA MONTEZA</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-white tracking-tight uppercase">
          WHY CONSIDER ALIBAUG FOR YOUR SECOND HOME?
        </h2>
        <p className="mt-2.5 text-xs sm:text-sm text-warmGray leading-relaxed font-sans">
          Three distinct lifestyle perspectives behind choosing Alibaug — thoughtfully brought together within one exclusive gated community, <strong className="text-white font-medium">Veda Monteza – The Privileged 42</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* REASON 1 — A COASTAL WEEKEND LIFESTYLE */}
        <article className="bg-charcoal-850 rounded-sm border border-white/10 hover:border-gold-500/40 transition-all overflow-hidden flex flex-col justify-between shadow-subtle">
          <div>
            <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-950">
              <img
                src="/images/properties/veda-monteza-pool.jpg"
                alt="Coastal weekend lifestyle and resort pool ambiance in Alibaug"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-850 via-charcoal-950/20 to-black/30" />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono uppercase tracking-wider font-semibold bg-charcoal-950/90 text-gold-400 border border-gold-500/40 backdrop-blur-md">
                  REASON 01 • COASTAL LIFESTYLE
                </span>
              </div>
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-cyanBrand text-xs uppercase tracking-wider font-semibold">
                <Waves className="w-4 h-4 shrink-0" />
                <span>A Coastal Weekend Lifestyle</span>
              </div>
              <h3 className="font-serif text-2xl font-light text-white">
                Your Escape by the Coast
              </h3>
              <p className="text-xs sm:text-sm text-warmGray leading-relaxed font-sans">
                Alibaug offers a refreshing change of pace with its coastal surroundings, beaches and relaxed weekend atmosphere. It is an appealing setting for those looking to create a personal holiday retreat away from the everyday city routine.
              </p>
            </div>
          </div>

          <div className="px-6 py-4 bg-charcoal-900/70 border-t border-white/5 text-[11px] text-warmGray font-mono">
            Coastal Alibaug Setting • Relaxed Holiday Retreat Atmosphere
          </div>
        </article>

        {/* REASON 2 — CREATE A VILLA THAT REFLECTS YOUR VISION */}
        <article className="bg-charcoal-850 rounded-sm border border-white/10 hover:border-gold-500/40 transition-all overflow-hidden flex flex-col justify-between shadow-subtle">
          <div>
            <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-950">
              <img
                src="/images/properties/veda-monteza-villa-grande.jpg"
                alt="Proposed European-inspired villa design concept at Veda Monteza Alibaug"
                width={1600}
                height={866}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-850 via-charcoal-950/20 to-black/30" />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono uppercase tracking-wider font-semibold bg-charcoal-950/90 text-gold-400 border border-gold-500/40 backdrop-blur-md">
                  REASON 02 • BESPOKE VILLA PLOTS
                </span>
              </div>
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-cyanBrand text-xs uppercase tracking-wider font-semibold">
                <Landmark className="w-4 h-4 shrink-0" />
                <span>Create a Villa That Reflects Your Vision</span>
              </div>
              <h3 className="font-serif text-2xl font-light text-white">
                Your Land. Your Vision.
              </h3>
              <p className="text-xs sm:text-sm text-warmGray leading-relaxed font-sans">
                Veda Monteza presents 42 branded villa plots with different plot categories and proposed European-inspired villa design concepts, offering buyers an opportunity to explore a second home that reflects their own lifestyle and preferences.
              </p>

              <div className="pt-2 space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold block">
                  Plot Categories & Proposed Villa Design Concepts (Not Completed Villas):
                </span>
                <div className="space-y-1.5">
                  {plotCategories.map((cat) => (
                    <div
                      key={cat.name}
                      className="flex items-center justify-between px-3 py-2 rounded bg-charcoal-900 border border-white/5 text-xs"
                    >
                      <span className="text-white font-medium">{cat.name}</span>
                      <span className="text-gold-300 font-mono">{cat.size}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-4 bg-charcoal-900/70 border-t border-white/5 text-[11px] text-warmGray font-mono">
            42 Branded Villa Plots • Approx. 4-Acre Development
          </div>
        </article>

        {/* REASON 3 — LIFESTYLE, LEISURE & CONNECTIVITY */}
        <article className="bg-charcoal-850 rounded-sm border border-white/10 hover:border-gold-500/40 transition-all overflow-hidden flex flex-col justify-between shadow-subtle">
          <div>
            <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-950">
              <img
                src="/images/properties/veda-monteza-clubhouse.jpg"
                alt="Clubhouse and 25 lifestyle amenities at Veda Monteza Alibaug"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-850 via-charcoal-950/20 to-black/30" />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono uppercase tracking-wider font-semibold bg-charcoal-950/90 text-gold-400 border border-gold-500/40 backdrop-blur-md">
                  REASON 03 • LEISURE & ACCESS
                </span>
              </div>
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-cyanBrand text-xs uppercase tracking-wider font-semibold">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Lifestyle, Leisure & Connectivity</span>
              </div>
              <h3 className="font-serif text-2xl font-light text-white">
                More Than a Weekend Destination
              </h3>
              <p className="text-xs sm:text-sm text-warmGray leading-relaxed font-sans">
                Discover a planned lifestyle with 25 amenities, leisure spaces and connectivity to key coastal destinations. The developer lists Mandwa Jetty at approximately 22 minutes from the project, subject to traffic and travel conditions.
              </p>

              <div className="pt-2">
                <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold block mb-2">
                  Key Highlighted Amenities:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {reason3Highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded bg-charcoal-900 border border-white/10 text-[11px] text-softWhite/90"
                    >
                      <CheckCircle2 className="w-3 h-3 text-cyanBrand shrink-0" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-4 bg-charcoal-900/70 border-t border-white/5 text-[11px] text-warmGray font-mono">
            Mandwa Jetty: Approx. 22 mins (developer estimate)
          </div>
        </article>
      </div>
    </section>
  );
};
