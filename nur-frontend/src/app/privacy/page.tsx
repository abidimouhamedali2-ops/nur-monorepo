'use client';

import Link from 'next/link';

export default function PrivacyPage() {
    const lastUpdated = '5 décembre 2025';

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
            <div className="container mx-auto px-4 py-12 max-w-3xl">
                <header className="mb-12">
                    <Link href="/" className="text-amber-600 hover:underline mb-4 inline-block">
                        ← Accueil
                    </Link>
                    <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-amber-600 to-emerald-600 dark:from-amber-400 dark:to-emerald-400 bg-clip-text text-transparent">
                        Politique de Confidentialité
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Dernière mise à jour : {lastUpdated}
                    </p>
                </header>

                <div className="glass-card p-8 space-y-8">
                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            1. Introduction
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Nūr ("nous", "notre", "nos") s'engage à protéger votre vie privée. Cette politique de
                            confidentialité explique comment nous collectons, utilisons et protégeons vos informations
                            lorsque vous utilisez notre application.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            2. Informations collectées
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                            Nous collectons les types d'informations suivants :
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
                            <li><strong>Données de préférences :</strong> Langue, thème, ville pour les horaires de prière</li>
                            <li><strong>Données de progression :</strong> Dernière sourate lue, versets marqués</li>
                            <li><strong>Données d'utilisation :</strong> Statistiques anonymes d'utilisation</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            3. Stockage local
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            La majorité de vos données sont stockées localement sur votre appareil via localStorage
                            et ne sont jamais transmises à des serveurs externes. Cela inclut vos préférences de lecture,
                            les compteurs d'adhkar et vos favoris.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            4. Utilisation des données
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Nous utilisons vos informations uniquement pour :
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400 mt-4">
                            <li>Personnaliser votre expérience utilisateur</li>
                            <li>Afficher les horaires de prière pour votre localisation</li>
                            <li>Sauvegarder votre progression de lecture</li>
                            <li>Améliorer l'application basé sur l'usage anonyme</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            5. Partage des données
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Nous ne vendons jamais vos données personnelles. Nous pouvons partager des données
                            anonymisées avec des services d'analyse pour améliorer l'application.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            6. Sécurité
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Nous prenons des mesures raisonnables pour protéger vos informations contre tout
                            accès non autorisé, modification ou divulgation.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            7. Vos droits
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Vous avez le droit de :
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400 mt-4">
                            <li>Accéder à vos données personnelles</li>
                            <li>Supprimer vos données (en effaçant le localStorage)</li>
                            <li>Refuser certaines collectes de données</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                            8. Contact
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Pour toute question concernant cette politique, contactez-nous à :
                            <a href="mailto:privacy@nur.app" className="text-amber-600 dark:text-amber-400 hover:underline ml-1">
                                privacy@nur.app
                            </a>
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
