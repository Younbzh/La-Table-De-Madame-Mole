import React from 'react';
import {
  Phone, MapPin, Clock, Star, Heart, Check, Leaf,
  ChevronRight, Users, Quote, Utensils,
} from 'lucide-react';
import { siteConfig } from './config/siteConfig';

const valueIcons = {
  leaf: Leaf,
  star: Star,
  heart: Heart,
  check: Check,
};

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-current" style={{ color: '#c49020' }} />
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#f6f1e8', fontFamily: "'Poppins', sans-serif" }}>

      {/* ── HERO ───────────────────────────────────────────── */}
      <header className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/nouveau-gerant-foodtruck.jpeg')", filter: 'saturate(0.65)' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, rgba(12,7,2,0.90) 0%, rgba(18,10,4,0.78) 55%, rgba(12,7,2,0.94) 100%)' }} />
        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />

        <div className="relative z-10 flex flex-col items-center text-center px-4 space-y-8 pt-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
            style={{ background: '#527a35', color: '#fff' }}>
            <Utensils className="w-3.5 h-3.5" />
            <span>Restaurant · Zone Atlanparc · Plescop</span>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.3em]" style={{ color: '#c49020' }}>La Table de</p>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight">
              Madame<br />
              <span style={{ color: '#c49020' }}>Molé</span>
            </h1>
          </div>

          <p className="text-lg sm:text-xl font-medium max-w-lg" style={{ color: '#e8ddc8' }}>
            Cuisine fraîche et conviviale<br />
            <span style={{ color: '#a0c870' }}>renouvelée chaque jour à l'ardoise</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center pt-4">
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-3 px-8 py-4 rounded-full font-black text-lg transition-all duration-300 hover:scale-105 shadow-2xl"
              style={{ background: '#527a35', color: '#fff' }}
            >
              <Phone className="w-5 h-5" />
              {siteConfig.contact.phone}
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.contact.fullAddress)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-full font-bold text-lg border-2 transition-all duration-300 hover:scale-105"
              style={{ borderColor: '#527a35', color: '#e8ddc8' }}
            >
              <MapPin className="w-5 h-5" />
              Nous trouver
            </a>
          </div>

          <div className="pt-8 animate-bounce" style={{ color: '#527a35' }}>
            <ChevronRight className="w-6 h-6 rotate-90" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full">
            <path d="M0,40 Q360,0 720,40 T1440,40 L1440,80 L0,80 Z" fill="#f6f1e8" />
          </svg>
        </div>
      </header>

      {/* ── FORMULE BANDEAU ────────────────────────────────── */}
      <section className="py-10 text-center" style={{ background: '#1b1108' }}>
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#527a35' }}>La formule du midi</p>
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 px-10 py-6 rounded-2xl border-2"
            style={{ borderColor: '#527a35', background: 'rgba(82,122,53,0.08)' }}>
            <span className="text-5xl font-black" style={{ color: '#c49020' }}>{siteConfig.formule.price}</span>
            <div className="text-left">
              <p className="text-xl font-black text-white mb-1">{siteConfig.formule.name}</p>
              <p className="text-sm font-medium" style={{ color: '#b0c898' }}>
                {siteConfig.formule.includes.join(' · ')}
              </p>
              <p className="text-xs mt-1" style={{ color: '#6a9050' }}>{siteConfig.formule.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HISTOIRE ───────────────────────────────────────── */}
      <section className="py-20" style={{ background: '#f6f1e8' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4" style={{ borderColor: '#d4c4a0' }}>
                <img
                  src="/nouveau-gerant-foodtruck.jpeg"
                  alt="Klervi et Bruno Allain, La Table de Madame Molé"
                  className="w-full h-80 lg:h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 w-40 h-40 rounded-full blur-3xl opacity-30"
                style={{ background: '#527a35' }} />
              <div className="absolute top-6 left-6 px-4 py-2 rounded-full text-sm font-bold shadow-lg"
                style={{ background: '#527a35', color: '#fff' }}>
                {siteConfig.owners.reprise}
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-sm font-bold uppercase tracking-widest" style={{ color: '#527a35' }}>Notre histoire</p>
              <h2 className="text-4xl sm:text-5xl font-black leading-tight" style={{ color: '#1b1108' }}>
                Klervi & Bruno,<br />
                <span style={{ color: '#527a35' }}>une nouvelle page</span>
              </h2>
              <p className="text-lg leading-relaxed" style={{ color: '#3d2a14' }}>
                Après une quinzaine d'années aux Antilles, Klervi et Bruno Allain sont revenus s'installer
                en Bretagne. En mars 2026, ils ont repris <strong>La Table de Madame Molé</strong> — une
                institution de la zone Atlanparc — avec une envie simple : continuer à faire plaisir.
              </p>
              <blockquote className="pl-5 py-1 text-lg italic font-semibold"
                style={{ borderLeft: '4px solid #527a35', color: '#3d2a14' }}>
                "{siteConfig.owners.quote}"
              </blockquote>
              <p className="text-lg leading-relaxed" style={{ color: '#3d2a14' }}>
                Aux fourneaux, <strong>Mickaël Vallée</strong> — ancien chef du Tournesol à Meucon — compose
                chaque jour une ardoise fraîche. Bruno assure le salé, Mickaël les desserts maison.
                Une équipe complémentaire au service de votre plaisir.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {['Ardoise du jour', 'Produits frais', 'Desserts maison', '50+ couverts/jour'].map((tag, i) => (
                  <span key={i} className="px-4 py-2 rounded-full text-sm font-bold"
                    style={{ background: '#efe5cb', color: '#3d2a14' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALEURS ────────────────────────────────────────── */}
      <section className="py-16" style={{ background: '#1b1108' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#527a35' }}>Notre engagement</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Ce qui nous tient à cœur</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.values.map((value, idx) => {
              const Icon = valueIcons[value.icon as keyof typeof valueIcons];
              return (
                <div key={idx} className="rounded-2xl p-7 text-center space-y-4"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(82,122,53,0.25)' }}>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl"
                    style={{ background: 'rgba(82,122,53,0.18)' }}>
                    <Icon className="w-7 h-7" style={{ color: '#8aab68' }} />
                  </div>
                  <h3 className="font-black text-lg text-white">{value.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#9a8870' }}>{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HORAIRES & ACCÈS ───────────────────────────────── */}
      <section className="py-20" style={{ background: '#f6f1e8' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#527a35' }}>Pratique</p>
            <h2 className="text-4xl sm:text-5xl font-black" style={{ color: '#1b1108' }}>Horaires & Accès</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-3">
              <h3 className="text-lg font-black mb-5 flex items-center gap-2" style={{ color: '#1b1108' }}>
                <Clock className="w-5 h-5" style={{ color: '#527a35' }} />
                Horaires d'ouverture
              </h3>
              {siteConfig.schedule.map((slot, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between px-5 py-3 rounded-xl"
                  style={{
                    background: slot.open ? 'rgba(82,122,53,0.08)' : 'rgba(0,0,0,0.04)',
                    border: `1px solid ${slot.open ? 'rgba(82,122,53,0.25)' : 'rgba(0,0,0,0.06)'}`,
                  }}
                >
                  <span className="font-black text-sm" style={{ color: slot.open ? '#1b1108' : '#a09080' }}>
                    {slot.day}
                  </span>
                  <span className="text-sm font-semibold" style={{ color: slot.open ? '#527a35' : '#c08878' }}>
                    {slot.time}
                  </span>
                </div>
              ))}
              <p className="text-xs pt-2" style={{ color: '#8a7060' }}>
                Vente à emporter disponible aux mêmes horaires
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-black mb-5 flex items-center gap-2" style={{ color: '#1b1108' }}>
                <MapPin className="w-5 h-5" style={{ color: '#527a35' }} />
                Nous trouver
              </h3>
              <div className="rounded-2xl p-6 space-y-4" style={{ background: '#efe5cb', border: '2px solid #d4c4a0' }}>
                <div>
                  <p className="font-black text-xl" style={{ color: '#1b1108' }}>La Table de Madame Molé</p>
                  <p className="font-semibold mt-1" style={{ color: '#3d2a14' }}>4, rue Camille-Claudel</p>
                  <p className="font-semibold" style={{ color: '#3d2a14' }}>Zone Atlanparc – Plescop (56)</p>
                </div>
                <div className="pt-2 border-t" style={{ borderColor: '#d4c4a0' }}>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 font-bold text-lg"
                    style={{ color: '#527a35' }}
                  >
                    <Phone className="w-5 h-5" />
                    {siteConfig.contact.phone}
                  </a>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.contact.fullAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105"
                  style={{ background: '#527a35', color: '#fff' }}
                >
                  <MapPin className="w-4 h-4" />
                  Ouvrir dans Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRIVATISATION ──────────────────────────────────── */}
      <section className="py-20" style={{ background: '#261a0c' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-sm font-bold uppercase tracking-widest" style={{ color: '#527a35' }}>
                Pour vos événements
              </p>
              <h2 className="text-4xl sm:text-5xl font-black leading-tight text-white">
                Privatisez<br />
                <span style={{ color: '#c49020' }}>La Table</span>
              </h2>
              <p className="text-lg leading-relaxed" style={{ color: '#c8b89a' }}>
                Envie d'un cadre chaleureux pour votre événement ? La Table de Madame Molé s'adapte
                à vos besoins le soir et le week-end, pour jusqu'à{' '}
                <strong className="text-white">{siteConfig.privatisation.capacity} personnes</strong>.
              </p>
              <blockquote className="pl-5 py-1 text-lg italic font-semibold"
                style={{ borderLeft: '4px solid #c49020', color: '#e8ddc8' }}>
                "{siteConfig.privatisation.atmosphere}"
              </blockquote>
              <p className="text-base leading-relaxed" style={{ color: '#c8b89a' }}>
                Menus sur mesure de l'apéritif au café, en format assis ou buffet. Des afterworks
                mensuels à thème sont également prévus, dont une soirée d'inspiration caribéenne.
              </p>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-black text-lg transition-all duration-300 hover:scale-105 shadow-xl"
                style={{ background: '#c49020', color: '#1b1108' }}
              >
                <Phone className="w-5 h-5" />
                Demander un devis
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {siteConfig.privatisation.events.map((event, idx) => (
                <div key={idx}
                  className="rounded-2xl p-6 flex flex-col items-center text-center gap-3"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(196,144,32,0.2)' }}>
                  <Users className="w-8 h-8" style={{ color: '#c49020' }} />
                  <p className="font-bold text-white text-sm">{event}</p>
                </div>
              ))}
              <div className="col-span-2 rounded-2xl p-6 text-center"
                style={{ background: 'rgba(82,122,53,0.12)', border: '1px solid rgba(82,122,53,0.3)' }}>
                <p className="text-3xl font-black text-white mb-1">
                  Jusqu'à {siteConfig.privatisation.capacity}
                </p>
                <p className="text-sm font-semibold" style={{ color: '#8aab68' }}>
                  personnes assises · davantage en buffet
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AVIS CLIENTS ───────────────────────────────────── */}
      <section className="py-20" style={{ background: '#f6f1e8' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#527a35' }}>Ils en parlent</p>
            <h2 className="text-4xl sm:text-5xl font-black" style={{ color: '#1b1108' }}>Vos avis</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {siteConfig.reviews.map((review, idx) => (
              <div key={idx}
                className="rounded-2xl p-7 space-y-4 flex flex-col"
                style={{ background: '#fff', border: '1px solid #d4c4a0', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                <Quote className="w-8 h-8" style={{ color: '#d4c4a0' }} />
                <StarRating count={review.rating} />
                <p className="text-base leading-relaxed flex-1 italic" style={{ color: '#3d2a14' }}>
                  "{review.text}"
                </p>
                <div className="pt-3 border-t" style={{ borderColor: '#ede0c8' }}>
                  <p className="font-black text-sm" style={{ color: '#1b1108' }}>{review.author}</p>
                  <p className="text-xs" style={{ color: '#8a7060' }}>{review.context} · {review.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────── */}
      <section className="py-20" style={{ background: '#1b1108' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#527a35' }}>
              Nous contacter
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-white">
              Réservation &<br />
              <span style={{ color: '#c49020' }}>Privatisation</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
              className="flex flex-col items-center gap-3 px-6 py-8 rounded-2xl font-bold transition-all duration-300 hover:scale-105"
              style={{ background: 'rgba(82,122,53,0.12)', border: '1px solid rgba(82,122,53,0.3)', color: '#b0c898' }}
            >
              <Phone className="w-8 h-8" style={{ color: '#8aab68' }} />
              <span className="text-xl">{siteConfig.contact.phone}</span>
              <span className="text-xs" style={{ color: '#5a8040' }}>Appeler pour réserver</span>
            </a>
            <div
              className="flex flex-col items-center gap-3 px-6 py-8 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#c8b89a' }}
            >
              <MapPin className="w-8 h-8" style={{ color: '#8aab68' }} />
              <span className="text-base font-semibold">4 rue Camille-Claudel</span>
              <span className="text-sm" style={{ color: '#5a8040' }}>Zone Atlanparc · Plescop (56)</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer className="py-10" style={{ background: '#100b04' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-black text-xl text-white">{siteConfig.name}</p>
              <p className="text-sm" style={{ color: '#7a6a58' }}>{siteConfig.tagline}</p>
            </div>

            <div className="text-center" style={{ color: '#7a6a58' }}>
              <p className="text-sm">&copy; {new Date().getFullYear()} {siteConfig.name} · Klervi & Bruno Allain</p>
              <p className="text-xs mt-1">
                Site créé par{' '}
                <a
                  href="https://mlle-cindy.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition-colors duration-200 underline"
                  style={{ color: '#527a35' }}
                >
                  MlleCindy
                </a>
              </p>
            </div>

            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 px-5 py-3 rounded-full font-bold transition-all duration-300 hover:scale-110"
              style={{ background: 'rgba(82,122,53,0.15)', color: '#8aab68' }}
            >
              <Phone className="w-5 h-5" />
              <span>{siteConfig.contact.phone}</span>
            </a>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Poppins', sans-serif; }
        @keyframes bounce {
          0%, 100% { transform: translateY(0) rotate(90deg); }
          50% { transform: translateY(8px) rotate(90deg); }
        }
        .animate-bounce { animation: bounce 1.6s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
