'use client';

import Link from 'next/link';

export default function AboutPage() {
    const features = [
        {
            icon: '📖',
            title: 'Saint Coran',
            description: 'Lisez le Coran complet avec traductions en français et translitération.',
        },
        {
            icon: '📚',
            title: 'Hadiths Authentiques',
            description: 'Accédez aux hadiths des collections majeures : Bukhari, Muslim, Abu Dawud, et plus encore.',
        },
        {
            icon: '🤲',
            title: 'Adhkar Quotidiens',
            description: 'Évocations du matin, du soir, après la prière avec compteur intégré.',
        },
        {
            icon: '🕌',
            title: 'Horaires de Prière',
            description: 'Horaires précis basés sur votre localisation avec géolocalisation automatique.',
        },
        {
            icon: '🌙',
            title: 'Mode Sombre',
            description: 'Interface adaptée à tous les moments de la journée avec thème clair/sombre.',
        },
        {
            icon: '📱',
            title: 'Progressive Web App',
            description: 'Installez l\'application sur votre appareil pour un accès hors-ligne.',
        },
    ];

    const sources = [
        {
            name: 'Al-Quran Cloud API',
            url: 'https://alquran.cloud',
            description: 'Texte arabe du Coran et traductions multilingues',
        },
        {
            name: 'Sunnah.com',
            url: 'https://sunnah.com',
            description: 'Collections de hadiths authentiques',
        },
        {
            name: 'API Aladhan',
            url: 'https://aladhan.com',
            description: 'API pour les horaires de prière mondiaux',
        },
        {
            name: 'Hisnul Muslim',
            url: 'https://hisnulmuslim.com',
            description: 'Collection d\'adhkar authentiques',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                {/* Header */}
                <header className="text-center mb-16 animate-fade-in">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-amber-500 to-emerald-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-3xl">ن</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-amber-600 to-emerald-600 dark:from-amber-400 dark:to-emerald-400 bg-clip-text text-transparent">
                            À propos de Nūr
                        </span>
                    </h1>
                    <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                        نور الهداية - La lumière de la guidance
                    </p>
                </header>

                {/* Mission */}
                <section className="glass-card p-8 mb-12 animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <h2 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
                        <span className="w-10 h-0.5 bg-gradient-to-r from-amber-500 to-emerald-500 rounded"></span>
                        Notre Mission
                    </h2>
                    <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
                        <strong>Nūr</strong> (نور) signifie "lumière" en arabe. Notre mission est d'apporter la lumière
                        de la guidance islamique à portée de main de chaque musulman, où qu'il soit.
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        Nous croyons que l'accès au Coran, aux hadiths et aux adhkar devrait être simple, gratuit
                        et accessible à tous. C'est pourquoi nous avons créé Nūr – un compagnon spirituel numérique
                        moderne, respectueux des traditions islamiques et optimisé pour votre vie quotidienne.
                    </p>
                </section>

                {/* Features */}
                <section className="mb-12 animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
                        <span className="w-10 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded"></span>
                        Fonctionnalités
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="glass-card p-6 card-hover"
                            >
                                <div className="text-4xl mb-4">{feature.icon}</div>
                                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Sources */}
                <section className="glass-card p-8 mb-12 animate-fade-in" style={{ animationDelay: '300ms' }}>
                    <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
                        <span className="w-10 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded"></span>
                        Sources Authentiques
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                        Nous utilisons uniquement des sources open-source vérifiées et authentiques pour garantir
                        l'exactitude du contenu islamique :
                    </p>
                    <div className="space-y-4">
                        {sources.map((source) => (
                            <a
                                key={source.name}
                                href={source.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors group"
                            >
                                <div>
                                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                                        {source.name}
                                    </h4>
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                        {source.description}
                                    </p>
                                </div>
                                <span className="text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform">
                                    →
                                </span>
                            </a>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className="text-center animate-fade-in" style={{ animationDelay: '400ms' }}>
                    <div className="font-arabic text-3xl text-amber-600 dark:text-amber-400 mb-6">
                        ﷽
                    </div>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-xl mx-auto">
                        Que Nūr soit une source de lumière et de guidance dans votre parcours spirituel.
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-emerald-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-amber-500/25 transition-all duration-300 hover:-translate-y-1"
                    >
                        <span>Commencer votre voyage</span>
                        <span>✨</span>
                    </Link>
                </section>
            </div>
        </div>
    );
}
