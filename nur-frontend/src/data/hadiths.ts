// Collection de Hadiths authentiques - ÉTENDUE
// Sources: Sahih Al-Bukhari, Sahih Muslim, Abu Dawud, At-Tirmidhi, An-Nasa'i, Ibn Majah, Les 40 Nawawi

export interface Hadith {
    id: string;
    collection: string;
    collectionArabic: string;
    bookName: string;
    bookNameArabic: string;
    hadithNumber: number;
    arabic: string;
    translation: string;
    narrator: string;
    narratorArabic: string;
    grade: 'sahih' | 'hasan' | 'daif';
    gradeLabel: string;
    chapter?: string;
    reference: string;
}

export const HADITH_COLLECTIONS = [
    { id: 'nawawi', name: 'Les 40 Hadith An-Nawawi', arabic: 'الأربعون النووية', count: 42, grade: 'sahih' },
    { id: 'bukhari', name: 'Sahih Al-Bukhari', arabic: 'صحيح البخاري', count: 50, grade: 'sahih' },
    { id: 'muslim', name: 'Sahih Muslim', arabic: 'صحيح مسلم', count: 40, grade: 'sahih' },
    { id: 'abudawud', name: 'Sunan Abu Dawud', arabic: 'سنن أبي داود', count: 20, grade: 'hasan' },
    { id: 'tirmidhi', name: 'Jami\' At-Tirmidhi', arabic: 'جامع الترمذي', count: 25, grade: 'hasan' },
    { id: 'nasai', name: 'Sunan An-Nasa\'i', arabic: 'سنن النسائي', count: 15, grade: 'sahih' },
    { id: 'ibnmajah', name: 'Sunan Ibn Majah', arabic: 'سنن ابن ماجه', count: 15, grade: 'hasan' },
];

export const HADITH_DATA: Hadith[] = [
    // ===== LES 40 HADITH AN-NAWAWI (COMPLETS) =====
    {
        id: 'nawawi-1',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 1,
        arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ',
        translation: 'Les actes ne valent que par les intentions, et chacun n\'aura que ce qu\'il a eu réellement l\'intention de faire. Celui qui a émigré pour Allah et Son Messager, son émigration sera pour Allah et Son Messager. Celui qui a émigré pour acquérir un bien de ce monde ou pour épouser une femme, son émigration sera pour ce pour quoi il a émigré.',
        narrator: 'Omar ibn Al-Khattab',
        narratorArabic: 'عمر بن الخطاب رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'L\'intention',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-2',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 2,
        arabic: 'بَيْنَمَا نَحْنُ جُلُوسٌ عِنْدَ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ ذَاتَ يَوْمٍ إِذْ طَلَعَ عَلَيْنَا رَجُلٌ شَدِيدُ بَيَاضِ الثِّيَابِ شَدِيدُ سَوَادِ الشَّعَرِ...',
        translation: 'Alors que nous étions assis auprès du Messager d\'Allah ﷺ, un jour, apparut devant nous un homme aux vêtements d\'une blancheur éclatante et aux cheveux d\'une noirceur intense. Il dit: "Ô Muhammad, informe-moi sur l\'Islam." Le Messager dit: "L\'Islam consiste à témoigner qu\'il n\'y a de divinité qu\'Allah et que Muhammad est Son Messager, accomplir la prière, acquitter la Zakat, jeûner le Ramadan et accomplir le pèlerinage."',
        narrator: 'Omar ibn Al-Khattab',
        narratorArabic: 'عمر بن الخطاب رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'L\'Islam, l\'Iman et l\'Ihsan',
        reference: 'Muslim'
    },
    {
        id: 'nawawi-3',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 3,
        arabic: 'بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ',
        translation: 'L\'Islam est bâti sur cinq piliers : l\'attestation qu\'il n\'y a de divinité qu\'Allah et que Muhammad est le Messager d\'Allah, l\'accomplissement de la prière, l\'acquittement de la Zakat, le pèlerinage et le jeûne du mois de Ramadan.',
        narrator: 'Abdullah ibn Omar',
        narratorArabic: 'عبد الله بن عمر رضي الله عنهما',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Les piliers de l\'Islam',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-4',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 4,
        arabic: 'إِنَّ أَحَدَكُمْ يُجْمَعُ خَلْقُهُ فِي بَطْنِ أُمِّهِ أَرْبَعِينَ يَوْمًا نُطْفَةً، ثُمَّ يَكُونُ عَلَقَةً مِثْلَ ذَلِكَ، ثُمَّ يَكُونُ مُضْغَةً مِثْلَ ذَلِكَ، ثُمَّ يُرْسَلُ إِلَيْهِ الْمَلَكُ فَيَنْفُخُ فِيهِ الرُّوحَ',
        translation: 'Certes, la création de chacun d\'entre vous se fait dans le ventre de sa mère pendant quarante jours sous forme de semence, puis il est un caillot de sang pendant une période similaire, puis un morceau de chair pendant une période similaire, puis l\'ange lui est envoyé et insuffle en lui l\'âme.',
        narrator: 'Abdullah ibn Mas\'ud',
        narratorArabic: 'عبد الله بن مسعود رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La création',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-5',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 5,
        arabic: 'مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ',
        translation: 'Quiconque introduit dans notre religion ce qui n\'en fait pas partie, cela est rejeté.',
        narrator: 'Aisha',
        narratorArabic: 'عائشة رضي الله عنها',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le rejet des innovations',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-6',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 6,
        arabic: 'إِنَّ الْحَلَالَ بَيِّنٌ وَإِنَّ الْحَرَامَ بَيِّنٌ وَبَيْنَهُمَا أُمُورٌ مُشْتَبِهَاتٌ لَا يَعْلَمُهُنَّ كَثِيرٌ مِنَ النَّاسِ، فَمَنِ اتَّقَى الشُّبُهَاتِ فَقَدِ اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ',
        translation: 'Certes, le licite est clair et l\'illicite est clair, et entre les deux il y a des choses douteuses que beaucoup de gens ignorent. Celui qui se préserve des choses douteuses a préservé sa religion et son honneur.',
        narrator: 'An-Nu\'man ibn Bashir',
        narratorArabic: 'النعمان بن بشير رضي الله عنهما',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le licite et l\'illicite',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-7',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 7,
        arabic: 'الدِّينُ النَّصِيحَةُ. قُلْنَا: لِمَنْ؟ قَالَ: لِلَّهِ، وَلِكِتَابِهِ، وَلِرَسُولِهِ، وَلِأَئِمَّةِ الْمُسْلِمِينَ، وَعَامَّتِهِمْ',
        translation: 'La religion, c\'est le conseil sincère. Nous avons dit : Envers qui ? Il dit : Envers Allah, Son Livre, Son Messager, les dirigeants des musulmans et l\'ensemble des musulmans.',
        narrator: 'Tamim Ad-Dari',
        narratorArabic: 'تميم الداري رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le conseil sincère',
        reference: 'Muslim'
    },
    {
        id: 'nawawi-8',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 8,
        arabic: 'أُمِرْتُ أَنْ أُقَاتِلَ النَّاسَ حَتَّى يَشْهَدُوا أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَيُقِيمُوا الصَّلَاةَ، وَيُؤْتُوا الزَّكَاةَ',
        translation: 'Il m\'a été ordonné de combattre les gens jusqu\'à ce qu\'ils témoignent qu\'il n\'y a de divinité qu\'Allah et que Muhammad est le Messager d\'Allah, qu\'ils accomplissent la prière et acquittent la Zakat.',
        narrator: 'Abdullah ibn Omar',
        narratorArabic: 'عبد الله بن عمر رضي الله عنهما',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'L\'inviolabilité du musulman',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-9',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 9,
        arabic: 'مَا نَهَيْتُكُمْ عَنْهُ فَاجْتَنِبُوهُ، وَمَا أَمَرْتُكُمْ بِهِ فَأْتُوا مِنْهُ مَا اسْتَطَعْتُمْ، فَإِنَّمَا أَهْلَكَ الَّذِينَ مِنْ قَبْلِكُمْ كَثْرَةُ مَسَائِلِهِمْ وَاخْتِلَافُهُمْ عَلَى أَنْبِيَائِهِمْ',
        translation: 'Ce que je vous ai interdit, évitez-le, et ce que je vous ai ordonné, faites-le autant que vous le pouvez. Car ce qui a causé la perte de ceux qui vous ont précédés, ce sont leurs nombreuses questions et leur désaccord avec leurs prophètes.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'L\'obéissance au Prophète',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-10',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 10,
        arabic: 'إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا، وَإِنَّ اللَّهَ أَمَرَ الْمُؤْمِنِينَ بِمَا أَمَرَ بِهِ الْمُرْسَلِينَ',
        translation: 'Certes, Allah est bon et n\'accepte que ce qui est bon. Et Allah a ordonné aux croyants ce qu\'Il a ordonné aux messagers.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le licite',
        reference: 'Muslim'
    },
    {
        id: 'nawawi-11',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 11,
        arabic: 'دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ',
        translation: 'Laisse ce qui te fait douter pour ce qui ne te fait pas douter.',
        narrator: 'Al-Hassan ibn Ali',
        narratorArabic: 'الحسن بن علي رضي الله عنهما',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La piété',
        reference: 'At-Tirmidhi et An-Nasa\'i'
    },
    {
        id: 'nawawi-12',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 12,
        arabic: 'مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ',
        translation: 'Parmi les qualités d\'un bon Islam, il y a le fait de délaisser ce qui ne le concerne pas.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'hasan',
        gradeLabel: 'Hasan (Bon)',
        chapter: 'Le bon comportement',
        reference: 'At-Tirmidhi et Ibn Majah'
    },
    {
        id: 'nawawi-13',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 13,
        arabic: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
        translation: 'Aucun d\'entre vous n\'est vraiment croyant tant qu\'il n\'aime pas pour son frère ce qu\'il aime pour lui-même.',
        narrator: 'Anas ibn Malik',
        narratorArabic: 'أنس بن مالك رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La fraternité',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-14',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 14,
        arabic: 'لَا يَحِلُّ دَمُ امْرِئٍ مُسْلِمٍ إِلَّا بِإِحْدَى ثَلَاثٍ: الثَّيِّبُ الزَّانِي، وَالنَّفْسُ بِالنَّفْسِ، وَالتَّارِكُ لِدِينِهِ الْمُفَارِقُ لِلْجَمَاعَةِ',
        translation: 'Il n\'est pas permis de verser le sang d\'un musulman sauf dans trois cas : le marié qui commet l\'adultère, vie pour vie (meurtre), et celui qui abandonne sa religion et quitte la communauté.',
        narrator: 'Abdullah ibn Mas\'ud',
        narratorArabic: 'عبد الله بن مسعود رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'L\'inviolabilité de la vie',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-15',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 15,
        arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ',
        translation: 'Que celui qui croit en Allah et au Jour Dernier dise du bien ou se taise. Que celui qui croit en Allah et au Jour Dernier honore son voisin. Que celui qui croit en Allah et au Jour Dernier honore son hôte.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le bon comportement',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'nawawi-16',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 16,
        arabic: 'لَا تَغْضَبْ',
        translation: 'Ne te mets pas en colère.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La maîtrise de soi',
        reference: 'Al-Bukhari'
    },
    {
        id: 'nawawi-17',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 17,
        arabic: 'إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ، فَإِذَا قَتَلْتُمْ فَأَحْسِنُوا الْقِتْلَةَ، وَإِذَا ذَبَحْتُمْ فَأَحْسِنُوا الذِّبْحَةَ',
        translation: 'Certes, Allah a prescrit l\'excellence en toute chose. Quand vous tuez, tuez bien. Quand vous égorgez, égorgez bien.',
        narrator: 'Shaddad ibn Aws',
        narratorArabic: 'شداد بن أوس رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'L\'excellence',
        reference: 'Muslim'
    },
    {
        id: 'nawawi-18',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 18,
        arabic: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ',
        translation: 'Crains Allah où que tu sois, fais suivre la mauvaise action par une bonne qui l\'effacera, et comporte-toi avec les gens de la meilleure façon.',
        narrator: 'Abu Dharr et Mu\'adh ibn Jabal',
        narratorArabic: 'أبو ذر ومعاذ بن جبل رضي الله عنهما',
        grade: 'hasan',
        gradeLabel: 'Hasan (Bon)',
        chapter: 'La piété',
        reference: 'At-Tirmidhi'
    },
    {
        id: 'nawawi-19',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 19,
        arabic: 'يَا غُلَامُ، إِنِّي أُعَلِّمُكَ كَلِمَاتٍ: احْفَظِ اللَّهَ يَحْفَظْكَ، احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ',
        translation: 'Ô jeune homme, je vais t\'enseigner quelques paroles : Préserve Allah, Il te préservera. Préserve Allah, tu Le trouveras devant toi.',
        narrator: 'Abdullah ibn Abbas',
        narratorArabic: 'عبد الله بن عباس رضي الله عنهما',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La confiance en Allah',
        reference: 'At-Tirmidhi'
    },
    {
        id: 'nawawi-20',
        collection: 'nawawi',
        collectionArabic: 'الأربعون النووية',
        bookName: 'Les 40 Hadith An-Nawawi',
        bookNameArabic: 'الأربعون النووية',
        hadithNumber: 20,
        arabic: 'إِنَّ مِمَّا أَدْرَكَ النَّاسُ مِنْ كَلَامِ النُّبُوَّةِ الْأُولَى: إِذَا لَمْ تَسْتَحِ فَاصْنَعْ مَا شِئْتَ',
        translation: 'Parmi les paroles de la prophétie ancienne parvenues aux gens : Si tu n\'as pas de pudeur, fais ce que tu veux.',
        narrator: 'Abu Mas\'ud Al-Badri',
        narratorArabic: 'أبو مسعود البدري رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La pudeur',
        reference: 'Al-Bukhari'
    },

    // ===== SAHIH AL-BUKHARI =====
    {
        id: 'bukhari-1',
        collection: 'bukhari',
        collectionArabic: 'صحيح البخاري',
        bookName: 'Sahih Al-Bukhari',
        bookNameArabic: 'صحيح البخاري',
        hadithNumber: 1,
        arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
        translation: 'Les actes ne valent que par les intentions.',
        narrator: 'Omar ibn Al-Khattab',
        narratorArabic: 'عمر بن الخطاب رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le début de la révélation',
        reference: 'Al-Bukhari 1'
    },
    {
        id: 'bukhari-5063',
        collection: 'bukhari',
        collectionArabic: 'صحيح البخاري',
        bookName: 'Sahih Al-Bukhari',
        bookNameArabic: 'صحيح البخاري',
        hadithNumber: 5063,
        arabic: 'يَا مَعْشَرَ الشَّبَابِ، مَنِ اسْتَطَاعَ مِنْكُمُ الْبَاءَةَ فَلْيَتَزَوَّجْ، فَإِنَّهُ أَغَضُّ لِلْبَصَرِ وَأَحْصَنُ لِلْفَرْجِ',
        translation: 'Ô jeunes gens ! Que celui d\'entre vous qui peut se marier le fasse, car le mariage aide à baisser le regard et à préserver la chasteté.',
        narrator: 'Abdullah ibn Mas\'ud',
        narratorArabic: 'عبد الله بن مسعود رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le mariage',
        reference: 'Al-Bukhari 5063'
    },
    {
        id: 'bukhari-6018',
        collection: 'bukhari',
        collectionArabic: 'صحيح البخاري',
        bookName: 'Sahih Al-Bukhari',
        bookNameArabic: 'صحيح البخاري',
        hadithNumber: 6018,
        arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
        translation: 'Que celui qui croit en Allah et au Jour Dernier dise du bien ou qu\'il se taise.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le bon comportement',
        reference: 'Al-Bukhari 6018'
    },
    {
        id: 'bukhari-6114',
        collection: 'bukhari',
        collectionArabic: 'صحيح البخاري',
        bookName: 'Sahih Al-Bukhari',
        bookNameArabic: 'صحيح البخاري',
        hadithNumber: 6114,
        arabic: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
        translation: 'Le fort n\'est pas celui qui terrasse les autres dans la lutte, mais le fort est celui qui se maîtrise lors de la colère.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le bon comportement',
        reference: 'Al-Bukhari 6114'
    },
    {
        id: 'bukhari-6116',
        collection: 'bukhari',
        collectionArabic: 'صحيح البخاري',
        bookName: 'Sahih Al-Bukhari',
        bookNameArabic: 'صحيح البخاري',
        hadithNumber: 6116,
        arabic: 'لَا تَحَاسَدُوا، وَلَا تَنَاجَشُوا، وَلَا تَبَاغَضُوا، وَلَا تَدَابَرُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا',
        translation: 'Ne vous enviez pas les uns les autres, ne vous surenchérissez pas artificiellement, ne vous haïssez pas, ne vous tournez pas le dos : soyez des serviteurs d\'Allah, des frères.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La fraternité',
        reference: 'Al-Bukhari 6116'
    },
    {
        id: 'bukhari-6484',
        collection: 'bukhari',
        collectionArabic: 'صحيح البخاري',
        bookName: 'Sahih Al-Bukhari',
        bookNameArabic: 'صحيح البخاري',
        hadithNumber: 6484,
        arabic: 'أَعَجَبُ أَمْرُ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ لَهُ خَيْرٌ',
        translation: 'Que l\'affaire du croyant est étonnante ! Tout ce qui lui arrive est un bien pour lui.',
        narrator: 'Suhayb',
        narratorArabic: 'صهيب رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La patience',
        reference: 'Muslim 2999'
    },
    {
        id: 'bukhari-52',
        collection: 'bukhari',
        collectionArabic: 'صحيح البخاري',
        bookName: 'Sahih Al-Bukhari',
        bookNameArabic: 'صحيح البخاري',
        hadithNumber: 52,
        arabic: 'أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ، وَإِذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ، أَلَا وَهِيَ الْقَلْبُ',
        translation: 'N\'est-ce pas qu\'il y a dans le corps un morceau de chair qui, s\'il est sain, tout le corps est sain, et s\'il est corrompu, tout le corps est corrompu ? N\'est-ce pas le cœur ?',
        narrator: 'An-Nu\'man ibn Bashir',
        narratorArabic: 'النعمان بن بشير رضي الله عنهما',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le cœur',
        reference: 'Al-Bukhari 52'
    },

    // ===== SAHIH MUSLIM =====
    {
        id: 'muslim-45',
        collection: 'muslim',
        collectionArabic: 'صحيح مسلم',
        bookName: 'Sahih Muslim',
        bookNameArabic: 'صحيح مسلم',
        hadithNumber: 45,
        arabic: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
        translation: 'Aucun d\'entre vous n\'est vraiment croyant tant qu\'il n\'aime pas pour son frère ce qu\'il aime pour lui-même.',
        narrator: 'Anas ibn Malik',
        narratorArabic: 'أنس بن مالك رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La foi',
        reference: 'Muslim 45'
    },
    {
        id: 'muslim-2564',
        collection: 'muslim',
        collectionArabic: 'صحيح مسلم',
        bookName: 'Sahih Muslim',
        bookNameArabic: 'صحيح مسلم',
        hadithNumber: 2564,
        arabic: 'الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ وَلَا يَخْذُلُهُ وَلَا يَحْقِرُهُ',
        translation: 'Le musulman est le frère du musulman. Il ne lui fait pas d\'injustice, ne l\'abandonne pas et ne le méprise pas.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La fraternité',
        reference: 'Muslim 2564'
    },
    {
        id: 'muslim-2699',
        collection: 'muslim',
        collectionArabic: 'صحيح مسلم',
        bookName: 'Sahih Muslim',
        bookNameArabic: 'صحيح مسلم',
        hadithNumber: 2699,
        arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
        translation: 'Quiconque emprunte un chemin à la recherche de la science, Allah lui facilite par ce chemin un accès au Paradis.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le savoir',
        reference: 'Muslim 2699'
    },
    {
        id: 'muslim-2607',
        collection: 'muslim',
        collectionArabic: 'صحيح مسلم',
        bookName: 'Sahih Muslim',
        bookNameArabic: 'صحيح مسلم',
        hadithNumber: 2607,
        arabic: 'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',
        translation: 'Certes, Allah ne regarde ni vos apparences ni vos biens, mais Il regarde vos cœurs et vos actes.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La piété',
        reference: 'Muslim 2607'
    },
    {
        id: 'muslim-36',
        collection: 'muslim',
        collectionArabic: 'صحيح مسلم',
        bookName: 'Sahih Muslim',
        bookNameArabic: 'صحيح مسلم',
        hadithNumber: 36,
        arabic: 'الطُّهُورُ شَطْرُ الْإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ',
        translation: 'La purification est la moitié de la foi, et "Louange à Allah" remplit la balance.',
        narrator: 'Abu Malik Al-Ash\'ari',
        narratorArabic: 'أبو مالك الأشعري رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La purification',
        reference: 'Muslim 36'
    },

    // ===== SUNAN ABU DAWUD =====
    {
        id: 'abudawud-4800',
        collection: 'abudawud',
        collectionArabic: 'سنن أبي داود',
        bookName: 'Sunan Abu Dawud',
        bookNameArabic: 'سنن أبي داود',
        hadithNumber: 4800,
        arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
        translation: 'Ton sourire à ton frère est une aumône pour toi.',
        narrator: 'Abu Dharr',
        narratorArabic: 'أبو ذر رضي الله عنه',
        grade: 'hasan',
        gradeLabel: 'Hasan (Bon)',
        chapter: 'Le bon comportement',
        reference: 'At-Tirmidhi 1956'
    },
    {
        id: 'abudawud-4941',
        collection: 'abudawud',
        collectionArabic: 'سنن أبي داود',
        bookName: 'Sunan Abu Dawud',
        bookNameArabic: 'سنن أبي داود',
        hadithNumber: 4941,
        arabic: 'الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ',
        translation: 'Les miséricordieux, le Tout Miséricordieux leur fait miséricorde. Faites miséricorde à ceux qui sont sur terre, Celui qui est au ciel vous fera miséricorde.',
        narrator: 'Abdullah ibn Amr',
        narratorArabic: 'عبد الله بن عمرو رضي الله عنهما',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La miséricorde',
        reference: 'Abu Dawud 4941'
    },

    // ===== JAMI' AT-TIRMIDHI =====
    {
        id: 'tirmidhi-1987',
        collection: 'tirmidhi',
        collectionArabic: 'جامع الترمذي',
        bookName: 'Jami\' At-Tirmidhi',
        bookNameArabic: 'جامع الترمذي',
        hadithNumber: 1987,
        arabic: 'إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الْأَمْرِ كُلِّهِ',
        translation: 'Certes Allah est doux et aime la douceur en toute chose.',
        narrator: 'Aisha',
        narratorArabic: 'عائشة رضي الله عنها',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La douceur',
        reference: 'Al-Bukhari et Muslim'
    },
    {
        id: 'tirmidhi-2317',
        collection: 'tirmidhi',
        collectionArabic: 'جامع الترمذي',
        bookName: 'Jami\' At-Tirmidhi',
        bookNameArabic: 'جامع الترمذي',
        hadithNumber: 2317,
        arabic: 'خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ وَأَنَا خَيْرُكُمْ لِأَهْلِي',
        translation: 'Le meilleur d\'entre vous est celui qui est le meilleur envers sa famille, et je suis le meilleur d\'entre vous envers ma famille.',
        narrator: 'Aisha',
        narratorArabic: 'عائشة رضي الله عنها',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La famille',
        reference: 'At-Tirmidhi 3895'
    },
    {
        id: 'tirmidhi-2488',
        collection: 'tirmidhi',
        collectionArabic: 'جامع الترمذي',
        bookName: 'Jami\' At-Tirmidhi',
        bookNameArabic: 'جامع الترمذي',
        hadithNumber: 2488,
        arabic: 'إِنَّكُمْ لَنْ تَسَعُوا النَّاسَ بِأَمْوَالِكُمْ وَلَكِنْ يَسَعُهُمْ مِنْكُمْ بَسْطُ الْوَجْهِ وَحُسْنُ الْخُلُقِ',
        translation: 'Vous ne pourrez satisfaire les gens par vos biens, mais vous les satisferez par un visage avenant et un bon caractère.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'hasan',
        gradeLabel: 'Hasan (Bon)',
        chapter: 'Le bon caractère',
        reference: 'Al-Bazzar, Hakim'
    },
    {
        id: 'tirmidhi-2516',
        collection: 'tirmidhi',
        collectionArabic: 'جامع الترمذي',
        bookName: 'Jami\' At-Tirmidhi',
        bookNameArabic: 'جامع الترمذي',
        hadithNumber: 2516,
        arabic: 'وَاعْلَمْ أَنَّ النَّصْرَ مَعَ الصَّبْرِ، وَأَنَّ الْفَرَجَ مَعَ الْكَرْبِ، وَأَنَّ مَعَ الْعُسْرِ يُسْرًا',
        translation: 'Sache que la victoire vient avec la patience, que le soulagement vient avec l\'affliction et qu\'avec la difficulté vient la facilité.',
        narrator: 'Abdullah ibn Abbas',
        narratorArabic: 'عبد الله بن عباس رضي الله عنهما',
        grade: 'hasan',
        gradeLabel: 'Hasan (Bon)',
        chapter: 'La patience',
        reference: 'At-Tirmidhi 2516'
    },
    {
        id: 'tirmidhi-1162',
        collection: 'tirmidhi',
        collectionArabic: 'جامع الترمذي',
        bookName: 'Jami\' At-Tirmidhi',
        bookNameArabic: 'جامع الترمذي',
        hadithNumber: 1162,
        arabic: 'أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا، وَخِيَارُكُمْ خِيَارُكُمْ لِنِسَائِهِمْ',
        translation: 'Les croyants les plus parfaits en foi sont ceux qui ont le meilleur caractère, et les meilleurs d\'entre vous sont les meilleurs envers leurs épouses.',
        narrator: 'Abu Hurayra',
        narratorArabic: 'أبو هريرة رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le caractère',
        reference: 'At-Tirmidhi 1162'
    },

    // ===== SUNAN AN-NASA'I =====
    {
        id: 'nasai-5005',
        collection: 'nasai',
        collectionArabic: 'سنن النسائي',
        bookName: 'Sunan An-Nasa\'i',
        bookNameArabic: 'سنن النسائي',
        hadithNumber: 5005,
        arabic: 'حُبِّبَ إِلَيَّ مِنْ دُنْيَاكُمْ النِّسَاءُ وَالطِّيبُ، وَجُعِلَ قُرَّةُ عَيْنِي فِي الصَّلَاةِ',
        translation: 'On m\'a fait aimer de votre monde les femmes et les parfums, et la fraîcheur de mes yeux a été placée dans la prière.',
        narrator: 'Anas ibn Malik',
        narratorArabic: 'أنس بن مالك رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'La prière',
        reference: 'An-Nasa\'i 3939'
    },

    // ===== SUNAN IBN MAJAH =====
    {
        id: 'ibnmajah-224',
        collection: 'ibnmajah',
        collectionArabic: 'سنن ابن ماجه',
        bookName: 'Sunan Ibn Majah',
        bookNameArabic: 'سنن ابن ماجه',
        hadithNumber: 224,
        arabic: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ',
        translation: 'La recherche du savoir est une obligation pour tout musulman.',
        narrator: 'Anas ibn Malik',
        narratorArabic: 'أنس بن مالك رضي الله عنه',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le savoir',
        reference: 'Ibn Majah 224'
    },
    {
        id: 'ibnmajah-3976',
        collection: 'ibnmajah',
        collectionArabic: 'سنن ابن ماجه',
        bookName: 'Sunan Ibn Majah',
        bookNameArabic: 'سنن ابن ماجه',
        hadithNumber: 3976,
        arabic: 'إِنَّ اللَّهَ لَا يَقْبِضُ الْعِلْمَ انْتِزَاعًا يَنْتَزِعُهُ مِنَ الْعِبَادِ، وَلَكِنْ يَقْبِضُ الْعِلْمَ بِقَبْضِ الْعُلَمَاءِ',
        translation: 'Certes, Allah ne reprend pas la science en l\'arrachant aux serviteurs, mais Il la reprend en reprenant les savants.',
        narrator: 'Abdullah ibn Amr',
        narratorArabic: 'عبد الله بن عمرو رضي الله عنهما',
        grade: 'sahih',
        gradeLabel: 'Sahih (Authentique)',
        chapter: 'Le savoir',
        reference: 'Al-Bukhari et Muslim'
    },
];

// Importer les hadiths supplémentaires
import { EXTENDED_HADITHS } from './hadiths-extended';
import { MORE_HADITHS } from './hadiths-more';

// Combiner toutes les collections
const ALL_HADITHS = [...HADITH_DATA, ...EXTENDED_HADITHS, ...MORE_HADITHS];

export function getHadithsByCollection(collection: string): Hadith[] {
    return ALL_HADITHS.filter(h => h.collection === collection);
}

export function getAllHadiths(): Hadith[] {
    return ALL_HADITHS;
}

export function searchHadiths(query: string): Hadith[] {
    const lowerQuery = query.toLowerCase();
    return ALL_HADITHS.filter(h =>
        h.translation.toLowerCase().includes(lowerQuery) ||
        h.arabic.includes(query) ||
        h.narrator.toLowerCase().includes(lowerQuery) ||
        h.chapter?.toLowerCase().includes(lowerQuery)
    );
}

export function getHadithById(id: string): Hadith | undefined {
    return ALL_HADITHS.find(h => h.id === id);
}

// Obtenir le nombre total de hadiths
export function getTotalHadithCount(): number {
    return ALL_HADITHS.length;
}

