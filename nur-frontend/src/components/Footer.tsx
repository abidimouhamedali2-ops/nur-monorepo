'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Coran', href: '/quran', icon: '📖' },
    { name: 'Hadith', href: '/hadith', icon: '📚' },
    { name: 'Adhkar', href: '/adhkar', icon: '🤲' },
    { name: 'Prières', href: '/prayer-times', icon: '🕌' },
  ];

  const resources = [
    { name: 'Profil', href: '/profile' },
    { name: 'À propos', href: '/about' },
    { name: 'Confidentialité', href: '/privacy' },
    { name: 'Conditions', href: '/terms' },
  ];

  return (
    <footer className="relative mt-20 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 text-white overflow-hidden border-t border-zinc-800">
      {/* Islamic Pattern Overlay */}
      <div className="absolute inset-0 islamic-pattern opacity-[0.03]"></div>

      {/* Decorative Top Border */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative w-14 h-14 group">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-emerald-500 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
                <Image
                  src="/logo.png"
                  alt="Nūr Logo"
                  width={56}
                  height={56}
                  className="rounded-full relative z-10"
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">
                  Nūr
                </h3>
                <p className="text-zinc-500 text-sm tracking-widest uppercase">نور الهداية</p>
              </div>
            </div>
            <p className="text-zinc-300 mb-6 max-w-md leading-relaxed">
              Votre compagnon spirituel numérique. Accédez au Saint Coran, aux hadiths authentiques,
              aux adhkar quotidiens et bien plus encore, où que vous soyez.
            </p>

            {/* Bismillah */}
            <div className="font-arabic text-2xl text-amber-400/80 mb-4">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-400 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-amber-400 rounded"></span>
              Liens rapides
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-zinc-300 hover:text-amber-400 transition-colors group"
                  >
                    <span className="group-hover:scale-110 transition-transform">{link.icon}</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-emerald-400 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-emerald-400 rounded"></span>
              Ressources
            </h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-zinc-300 hover:text-emerald-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social / Contact */}
            <div className="mt-6">
              <h5 className="text-sm text-zinc-400 mb-3">Sources & APIs</h5>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://alquran.cloud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 text-xs bg-zinc-800 hover:bg-zinc-700 rounded-full text-zinc-300 transition-colors"
                >
                  Al-Quran Cloud
                </a>
                <a
                  href="https://aladhan.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 text-xs bg-zinc-800 hover:bg-zinc-700 rounded-full text-zinc-300 transition-colors"
                >
                  Aladhan API
                </a>
                <a
                  href="https://sunnah.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 text-xs bg-zinc-800 hover:bg-zinc-700 rounded-full text-zinc-300 transition-colors"
                >
                  Sunnah.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-700/50 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-400 text-sm text-center md:text-left">
              © {currentYear} Nūr. Tous droits réservés. Conçu avec ❤️ pour la communauté musulmane.
            </p>
            <div className="flex items-center gap-4 text-sm text-zinc-400">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Confidentialité
              </Link>
              <span>•</span>
              <Link href="/terms" className="hover:text-white transition-colors">
                Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-0 right-0 w-60 h-60 bg-emerald-500/5 rounded-full blur-3xl"></div>
    </footer>
  );
}
