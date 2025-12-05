'use client';

import Link from 'next/link';

export default function TermsPage() {
    const lastUpdated = '5 décembre 2025';

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
            <div className="container mx-auto px-4 py-12 max-w-3xl">
                <header className="mb-12">
                    <Link href="/" className="text-amber-600 hover:underline mb-4 inline-block">
                        ← Accueil
                    </Link>
                    <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-amber-600 to-emerald-600 dark:from-amber-400 dark:to-emerald-400 bg-clip-text text-transparent">
                        Conditions d'Utilisation
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Dernière mise à jour : {lastUpdated}
                    </p>
                </header>

                <div className="glass-card p-8 space-y-8">
                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            1. Acceptation des conditions
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            En utilisant Nūr, vous acceptez ces conditions d'utilisation. Si vous n'acceptez pas
                            ces conditions, veuillez ne pas utiliser l'application.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            2. Description du service
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Nūr est une application web gratuite fournissant un accès au Saint Coran, aux hadiths
                            authentiques, aux adhkar (évocations) et aux horaires de prière. Le service est fourni
                            "tel quel" sans garantie d'aucune sorte.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            3. Contenu islamique
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                            Le contenu islamique provient de sources vérifiées et authentiques. Cependant :
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
                            <li>Nous ne remplaçons pas les conseils d'un savant qualifié</li>
                            <li>L'Assistant IA fournit des informations générales et non des fatwas</li>
                            <li>Les horaires de prière sont fournis à titre indicatif</li>
                            <li>Vérifiez toujours auprès de sources locales fiables</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            4. Utilisation appropriée
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Vous acceptez d'utiliser Nūr uniquement à des fins licites et conformes à l'éthique
                            islamique. Toute utilisation abusive, irrespectueuse ou détournée du contenu sacré
                            est strictement interdite.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            5. Propriété intellectuelle
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Le texte du Coran et les hadiths appartiennent au patrimoine islamique commun.
                            Le code source de l'application, le design et la marque Nūr sont protégés par les
                            droits d'auteur. Les traductions sont créditées à leurs auteurs respectifs.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            6. Limitation de responsabilité
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Nūr est fourni gratuitement et sans garantie. Nous ne sommes pas responsables des
                            erreurs éventuelles dans le contenu, des interruptions de service, ou de tout dommage
                            résultant de l'utilisation de l'application.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            7. Modifications
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications
                            seront effectives dès leur publication sur cette page.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            8. Contact
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Pour toute question concernant ces conditions, contactez-nous à :
                            <a href="mailto:contact@nur.app" className="text-amber-600 dark:text-amber-400 hover:underline ml-1">
                                contact@nur.app
                            </a>
                        </p>
                    </section>

                    <section className="pt-6 border-t border-zinc-200 dark:border-zinc-700">
                        <p className="text-center text-zinc-500 dark:text-zinc-400 italic">
                            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                        </p>
                        <p className="text-center text-sm text-zinc-400 dark:text-zinc-500 mt-2">
                            Que Allah vous guide dans votre utilisation de Nūr
                        </p>
                    </section>
                </div>

                <div className="mt-8 text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all"
                    >
                        Retour à l'accueil
                    </Link>
                </div>
            </div>
        </div>
    );
}
