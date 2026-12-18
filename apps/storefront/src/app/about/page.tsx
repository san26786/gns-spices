import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: 'Our Legacy — GNS Spices' };

const QUALITIES = ['No Artificial Colours', 'Zero Preservatives', 'Stone Ground Quality', 'Ethically Sourced'];

const STATS = [
  { value: '50+', label: 'Years Legacy' },
  { value: '100%', label: 'Natural' },
  { value: '25+', label: 'Countries' },
  { value: 'FSSAI', label: 'Certified' },
];

export default function AboutPage() {
  return (
    <div className="text-white">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-20 text-center animate-fade-in">
        <span className="inline-block rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-1.5 text-[0.65rem] font-bold tracking-[0.3em] uppercase text-amber-400">
          Since 1972
        </span>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
          Our <span className="text-amber-400">Legacy</span>
        </h1>
        <p className="mt-6 max-w-xl mx-auto text-zinc-400 leading-relaxed sm:text-lg">
          Three generations of spice merchants dedicated to purity, provenance, and authentic Indian flavours.
        </p>
      </section>

      {/* PURITY */}
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-16 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-amber-500/10 blur-3xl" aria-hidden />
          <div className="group relative aspect-[584/540] rounded-3xl overflow-hidden bg-spice-maroon shadow-2xl ring-1 ring-white/10">
            <Image
              src="/home/our-story.webp"
              alt="Chilli flakes in a wooden bowl beside a box of whole and ground spices on a red background"
              fill
              sizes="(min-width: 768px) 560px, 100vw"
              className="object-cover object-bottom saturate-[1.1] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/10 to-transparent" aria-hidden />
            <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.45)]" aria-hidden />
            <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 rounded-2xl border border-white/15 bg-black/55 px-5 py-3.5 backdrop-blur-md">
              <p className="text-[0.6rem] font-bold tracking-[0.3em] uppercase text-amber-400">Established</p>
              <p className="mt-1 text-2xl font-bold tracking-wide text-white">1972</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Purity in <span className="text-amber-400">every seed.</span>
          </h2>
          <p className="mt-6 text-zinc-400 leading-relaxed">
            Our spices are sourced directly from trusted farming communities across Kerala and Rajasthan.
          </p>
          <p className="mt-4 text-zinc-400 leading-relaxed">
            Through careful harvesting and traditional grinding methods, we preserve the aroma and authenticity nature intended.
          </p>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm text-zinc-200">
            {QUALITIES.map((q) => (
              <li key={q} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden />
                {q}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="glass-card px-4 py-7 text-center">
              <p className="text-3xl sm:text-4xl font-bold text-amber-500">{s.value}</p>
              <p className="mt-2 text-[0.6rem] tracking-[0.3em] uppercase text-zinc-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <figure className="glass-card relative rounded-3xl px-6 py-14 sm:px-12 md:py-16 text-center">
          <span aria-hidden className="absolute top-3 left-6 font-serif text-7xl leading-none text-amber-500/30 select-none">
            &ldquo;
          </span>
          <blockquote className="max-w-3xl mx-auto text-xl sm:text-2xl md:text-3xl italic leading-relaxed text-white">
            &ldquo;Pure spice doesn&apos;t need a sales pitch. It needs a fair price and an honest scale.&rdquo;
          </blockquote>
          <figcaption className="mt-6 text-xs font-bold tracking-[0.2em] uppercase text-amber-500">
            — G. N. Subramanian
          </figcaption>
        </figure>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-24 md:pt-16 md:pb-28">
        <div className="glass-card rounded-3xl px-6 py-14 sm:px-12 md:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Experience the GNS Difference</h2>
          <p className="mt-5 text-sm text-zinc-400">Authentic Indian spices crafted with generations of expertise.</p>
          <Link href="/shop" className="btn-primary mt-8 inline-block">
            Explore Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
