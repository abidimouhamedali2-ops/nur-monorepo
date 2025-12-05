// Adhkar authentiques - Collection COMPLÈTE
// Source: Hisnul Muslim (Forteresse du Musulman) par Sa'id ibn Ali ibn Wahf Al-Qahtani

export interface Dhikr {
    id: string;
    category: string;
    categoryArabic: string;
    arabic: string;
    transliteration: string;
    translation: string;
    reference: string;
    repeat: number;
    benefit?: string;
}

export const ADHKAR_CATEGORIES = [
    { id: 'morning', name: 'Adhkar du matin', arabic: 'أذكار الصباح', icon: '🌅', count: 20 },
    { id: 'evening', name: 'Adhkar du soir', arabic: 'أذكار المساء', icon: '🌙', count: 20 },
    { id: 'sleep', name: 'Avant de dormir', arabic: 'أذكار النوم', icon: '😴', count: 12 },
    { id: 'wakeup', name: 'Au réveil', arabic: 'أذكار الاستيقاظ', icon: '⏰', count: 5 },
    { id: 'prayer', name: 'Après la prière', arabic: 'أذكار بعد الصلاة', icon: '🕌', count: 15 },
    { id: 'general', name: 'Adhkar généraux', arabic: 'أذكار متنوعة', icon: '📿', count: 25 },
    { id: 'food', name: 'Nourriture', arabic: 'أذكار الطعام', icon: '🍽️', count: 8 },
    { id: 'travel', name: 'Voyage', arabic: 'أذكار السفر', icon: '✈️', count: 10 },
    { id: 'protection', name: 'Protection', arabic: 'أذكار الحماية', icon: '🛡️', count: 10 },
    { id: 'istighfar', name: 'Demande de pardon', arabic: 'الاستغفار', icon: '🤲', count: 8 },
];

export const ADHKAR_DATA: Dhikr[] = [
    // ===== ADHKAR DU MATIN =====
    {
        id: 'morning-1',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَـهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        transliteration: 'Asbahna wa asbahal-mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadir',
        translation: 'Nous voilà au matin et la royauté appartient à Allah. Louange à Allah. Il n\'y a de divinité qu\'Allah, Unique sans associé. A Lui la royauté et la louange. Et Il est capable de toute chose.',
        reference: 'Abu Dawud 4/317',
        repeat: 1,
        benefit: 'Protection et bénédiction pour la journée'
    },
    {
        id: 'morning-2',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
        transliteration: 'Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu wa ilaykan-nushur',
        translation: 'Ô Allah! C\'est par Toi que nous nous retrouvons au matin et c\'est par Toi que nous nous retrouvons au soir. C\'est par Toi que nous vivons et c\'est par Toi que nous mourons, et vers Toi sera la résurrection.',
        reference: 'At-Tirmidhi 5/466',
        repeat: 1
    },
    {
        id: 'morning-3',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ',
        transliteration: 'Allahumma anta rabbi la ilaha illa ant, khalaqtani wa ana \'abduk, wa ana \'ala \'ahdika wa wa\'dika mastata\'t, a\'udhu bika min sharri ma sana\'t, abu\'u laka bini\'matika \'alay, wa abu\'u bidhanbi faghfir li fa innahu la yaghfirudh-dhunuba illa ant',
        translation: 'Ô Allah! Tu es mon Seigneur. Il n\'y a de divinité que Toi. Tu m\'as créé et je suis Ton serviteur. Je suis sur Ton engagement et Ta promesse autant que je le puis. Je cherche refuge auprès de Toi contre le mal que j\'ai fait. Je reconnais devant Toi Ton bienfait à mon égard et je reconnais mon péché devant Toi. Pardonne-moi car nul autre que Toi ne pardonne les péchés.',
        reference: 'Al-Bukhari 7/150 - Sayyidul Istighfar',
        repeat: 1,
        benefit: 'Qui le dit le matin avec foi et meurt le même jour entrera au Paradis'
    },
    {
        id: 'morning-4',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ',
        transliteration: 'Subhanallahi wa bihamdih',
        translation: 'Gloire à Allah et louange à Lui',
        reference: 'Muslim 4/2071',
        repeat: 100,
        benefit: 'Ses péchés seront pardonnés même s\'ils sont aussi nombreux que l\'écume de la mer'
    },
    {
        id: 'morning-5',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'لاَ إِلَهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        transliteration: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadir',
        translation: 'Il n\'y a de divinité qu\'Allah, Unique sans associé. A Lui la royauté et la louange, et Il est capable de toute chose.',
        reference: 'Al-Bukhari 4/95, Muslim 4/2071',
        repeat: 10,
        benefit: '10 bonnes actions, 10 péchés effacés, protection contre le diable'
    },
    {
        id: 'morning-6',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
        transliteration: 'A\'udhu bikalimati-llahit-tammati min sharri ma khalaq',
        translation: 'Je cherche protection auprès des paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé.',
        reference: 'Muslim 4/2081',
        repeat: 3,
        benefit: 'Protection contre tout mal'
    },
    {
        id: 'morning-7',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
        transliteration: 'Bismillahil-ladhi la yadurru ma\'asmihi shay\'un fil-ardi wa la fis-sama\'i wa huwas-sami\'ul-\'alim',
        translation: 'Au nom d\'Allah dont le nom protège de tout mal sur terre et dans le ciel, et Il est l\'Audient, l\'Omniscient.',
        reference: 'Abu Dawud 4/323, At-Tirmidhi 5/465',
        repeat: 3,
        benefit: 'Rien ne lui nuira'
    },
    {
        id: 'morning-8',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي',
        transliteration: 'Allahumma inni as\'alukal-\'afiyata fid-dunya wal-akhirah. Allahumma inni as\'alukal-\'afwa wal-\'afiyata fi dini wa dunyaya wa ahli wa mali',
        translation: 'Ô Allah! Je Te demande le bien-être dans ce monde et dans l\'au-delà. Ô Allah! Je Te demande le pardon et le bien-être dans ma religion, ma vie, ma famille et mes biens.',
        reference: 'Ibn Majah 2/332',
        repeat: 1
    },
    {
        id: 'morning-9',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ',
        transliteration: 'Allahumma \'afini fi badani, Allahumma \'afini fi sam\'i, Allahumma \'afini fi basari, la ilaha illa ant',
        translation: 'Ô Allah! Accorde-moi la santé dans mon corps. Ô Allah! Accorde-moi la santé dans mon ouïe. Ô Allah! Accorde-moi la santé dans ma vue. Il n\'y a de divinité que Toi.',
        reference: 'Abu Dawud 4/324',
        repeat: 3
    },
    {
        id: 'morning-10',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ',
        transliteration: 'Allahumma inni a\'udhu bika minal-kufr, wal-faqr, wa a\'udhu bika min \'adhabil-qabr, la ilaha illa ant',
        translation: 'Ô Allah! Je cherche refuge auprès de Toi contre la mécréance et la pauvreté. Je cherche refuge auprès de Toi contre le châtiment de la tombe. Il n\'y a de divinité que Toi.',
        reference: 'Abu Dawud 4/324',
        repeat: 3
    },
    {
        id: 'morning-11',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
        transliteration: 'Ya Hayyu ya Qayyum, birahmatika astaghith. Aslih li sha\'ni kullah, wa la takilni ila nafsi tarfata \'ayn',
        translation: 'Ô Vivant, ô Subsistant! Par Ta miséricorde je cherche secours. Améliore toute ma situation et ne me laisse pas à moi-même ne serait-ce qu\'un clin d\'œil.',
        reference: 'Al-Hakim 1/545',
        repeat: 1
    },
    {
        id: 'morning-12',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
        transliteration: 'Asbahna \'ala fitratil-Islam, wa \'ala kalimatil-ikhlas, wa \'ala dini nabiyyina Muhammad ﷺ, wa \'ala millati abina Ibrahima hanifan musliman wa ma kana minal-mushrikin',
        translation: 'Nous voilà au matin sur la nature originelle de l\'Islam, sur la parole de la sincérité, sur la religion de notre Prophète Muhammad ﷺ et sur la voie de notre père Abraham, pur monothéiste, soumis à Allah, et il n\'était pas du nombre des polythéistes.',
        reference: 'Ahmad 3/406',
        repeat: 1
    },
    {
        id: 'morning-13',
        category: 'morning',
        categoryArabic: 'أذكار الصباح',
        arabic: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا',
        transliteration: 'Raditu billahi rabba, wa bil-Islami dina, wa bi-Muhammadin ﷺ nabiyya',
        translation: 'J\'ai agréé Allah comme Seigneur, l\'Islam comme religion et Muhammad ﷺ comme Prophète.',
        reference: 'Abu Dawud 4/318',
        repeat: 3,
        benefit: 'Allah s\'engage à le satisfaire au Jour de la Résurrection'
    },

    // ===== ADHKAR DU SOIR =====
    {
        id: 'evening-1',
        category: 'evening',
        categoryArabic: 'أذكار المساء',
        arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَـهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        transliteration: 'Amsayna wa amsal-mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadir',
        translation: 'Nous voilà au soir et la royauté appartient à Allah. Louange à Allah. Il n\'y a de divinité qu\'Allah, Unique sans associé. A Lui la royauté et la louange. Et Il est capable de toute chose.',
        reference: 'Abu Dawud 4/317',
        repeat: 1
    },
    {
        id: 'evening-2',
        category: 'evening',
        categoryArabic: 'أذكار المساء',
        arabic: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ',
        transliteration: 'Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu wa ilaykal-masir',
        translation: 'Ô Allah! C\'est par Toi que nous nous retrouvons au soir et c\'est par Toi que nous nous retrouvons au matin. C\'est par Toi que nous vivons et c\'est par Toi que nous mourons, et vers Toi sera le retour.',
        reference: 'At-Tirmidhi 5/466',
        repeat: 1
    },
    {
        id: 'evening-3',
        category: 'evening',
        categoryArabic: 'أذكار المساء',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
        transliteration: 'A\'udhu bikalimati-llahit-tammati min sharri ma khalaq',
        translation: 'Je cherche protection auprès des paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé.',
        reference: 'Muslim 4/2081',
        repeat: 3,
        benefit: 'Protection contre tout mal durant la nuit'
    },
    {
        id: 'evening-4',
        category: 'evening',
        categoryArabic: 'أذكار المساء',
        arabic: 'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',
        transliteration: 'Allahumma ma amsa bi min ni\'matin aw bi-ahadin min khalqika faminka wahdaka la sharika lak, falakal-hamdu wa lakash-shukr',
        translation: 'Ô Allah! Tout bienfait dont je jouis ce soir ou dont jouit l\'une de Tes créatures vient de Toi seul, sans associé. A Toi la louange et à Toi la reconnaissance.',
        reference: 'Abu Dawud 4/318',
        repeat: 1,
        benefit: 'S\'acquitter de la gratitude envers Allah pour ce jour'
    },

    // ===== AVANT DE DORMIR =====
    {
        id: 'sleep-1',
        category: 'sleep',
        categoryArabic: 'أذكار النوم',
        arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        transliteration: 'Bismika allahumma amutu wa ahya',
        translation: 'C\'est en Ton nom, ô Allah, que je meurs et que je vis.',
        reference: 'Al-Bukhari 11/113',
        repeat: 1
    },
    {
        id: 'sleep-2',
        category: 'sleep',
        categoryArabic: 'أذكار النوم',
        arabic: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
        transliteration: 'Allahumma qini \'adhabaka yawma tab\'athu \'ibadak',
        translation: 'Ô Allah! Préserve-moi de Ton châtiment le jour où Tu ressusciteras Tes serviteurs.',
        reference: 'Abu Dawud 4/311',
        repeat: 3
    },
    {
        id: 'sleep-3',
        category: 'sleep',
        categoryArabic: 'أذكار النوم',
        arabic: 'سُبْحَانَ اللَّهِ',
        transliteration: 'Subhanallah',
        translation: 'Gloire à Allah',
        reference: 'Al-Bukhari, Muslim (Tasbih de Fatima)',
        repeat: 33,
        benefit: 'Fatima (رضي الله عنها) le faisait au coucher'
    },
    {
        id: 'sleep-4',
        category: 'sleep',
        categoryArabic: 'أذكار النوم',
        arabic: 'الْحَمْدُ لِلَّهِ',
        transliteration: 'Alhamdulillah',
        translation: 'Louange à Allah',
        reference: 'Al-Bukhari, Muslim (Tasbih de Fatima)',
        repeat: 33
    },
    {
        id: 'sleep-5',
        category: 'sleep',
        categoryArabic: 'أذكار النوم',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        translation: 'Allah est le Plus Grand',
        reference: 'Al-Bukhari, Muslim (Tasbih de Fatima)',
        repeat: 34
    },
    {
        id: 'sleep-6',
        category: 'sleep',
        categoryArabic: 'أذكار النوم',
        arabic: 'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ',
        transliteration: 'Allahumma aslamtu nafsi ilayk, wa fawwadtu amri ilayk, wa wajjahtu wajhi ilayk, wa alja\'tu zahri ilayk, raghbatan wa rahbatan ilayk, la malja\'a wa la manja minka illa ilayk. Amantu bikitabikalladhi anzalt, wa binabiyyikalladhi arsalt',
        translation: 'Ô Allah! Je me suis soumis à Toi, je T\'ai confié mes affaires, j\'ai dirigé mon visage vers Toi, j\'ai cherché refuge auprès de Toi, par désir et par crainte de Toi. Il n\'y a de refuge et d\'échappatoire contre Toi qu\'auprès de Toi. J\'ai cru en Ton Livre que Tu as révélé et en Ton Prophète que Tu as envoyé.',
        reference: 'Al-Bukhari 11/113, Muslim 4/2081',
        repeat: 1,
        benefit: 'Si tu meurs cette nuit, tu seras sur la fitra'
    },

    // ===== AU RÉVEIL =====
    {
        id: 'wakeup-1',
        category: 'wakeup',
        categoryArabic: 'أذكار الاستيقاظ',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
        transliteration: 'Alhamdu lillahil-ladhi ahyana ba\'da ma amatana wa ilayhin-nushur',
        translation: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir. Et vers Lui sera la résurrection.',
        reference: 'Al-Bukhari 11/113',
        repeat: 1
    },
    {
        id: 'wakeup-2',
        category: 'wakeup',
        categoryArabic: 'أذكار الاستيقاظ',
        arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ',
        transliteration: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadir, subhanallah, walhamdulillah, wa la ilaha illallah, wallahu akbar, wa la hawla wa la quwwata illa billahil-\'aliyyil-\'adhim',
        translation: 'Il n\'y a de divinité qu\'Allah, Unique sans associé. A Lui la royauté et la louange, et Il est capable de toute chose. Gloire à Allah, Louange à Allah, Il n\'y a de divinité qu\'Allah, Allah est le Plus Grand, Il n\'y a de force ni de puissance qu\'en Allah, le Très-Haut, le Très-Grand.',
        reference: 'Al-Bukhari',
        repeat: 1,
        benefit: 'Puis demander à Allah et Il exaucera'
    },

    // ===== APRÈS LA PRIÈRE =====
    {
        id: 'prayer-1',
        category: 'prayer',
        categoryArabic: 'أذكار بعد الصلاة',
        arabic: 'أَسْتَغْفِرُ اللهَ',
        transliteration: 'Astaghfirullah',
        translation: 'Je demande pardon à Allah',
        reference: 'Muslim 1/414',
        repeat: 3
    },
    {
        id: 'prayer-2',
        category: 'prayer',
        categoryArabic: 'أذكار بعد الصلاة',
        arabic: 'اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ، تَبَارَكْتَ يَا ذَا الْجَلاَلِ وَالإِكْرَامِ',
        transliteration: 'Allahumma antas-salam wa minkas-salam, tabarakta ya dhal-jalali wal-ikram',
        translation: 'Ô Allah! Tu es la Paix et de Toi vient la paix. Béni sois-Tu, ô Détenteur de la majesté et de la générosité.',
        reference: 'Muslim 1/414',
        repeat: 1
    },
    {
        id: 'prayer-3',
        category: 'prayer',
        categoryArabic: 'أذكار بعد الصلاة',
        arabic: 'سُبْحَانَ اللهِ',
        transliteration: 'Subhanallah',
        translation: 'Gloire à Allah',
        reference: 'Muslim 1/418',
        repeat: 33
    },
    {
        id: 'prayer-4',
        category: 'prayer',
        categoryArabic: 'أذكار بعد الصلاة',
        arabic: 'الْحَمْدُ لِلَّهِ',
        transliteration: 'Alhamdulillah',
        translation: 'Louange à Allah',
        reference: 'Muslim 1/418',
        repeat: 33
    },
    {
        id: 'prayer-5',
        category: 'prayer',
        categoryArabic: 'أذكار بعد الصلاة',
        arabic: 'اللهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        translation: 'Allah est le Plus Grand',
        reference: 'Muslim 1/418',
        repeat: 33
    },
    {
        id: 'prayer-6',
        category: 'prayer',
        categoryArabic: 'أذكار بعد الصلاة',
        arabic: 'لاَ إِلَهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        transliteration: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa \'ala kulli shay\'in qadir',
        translation: 'Il n\'y a de divinité qu\'Allah, Unique sans associé. A Lui la royauté, à Lui la louange, et Il est capable de toute chose.',
        reference: 'Muslim 1/418',
        repeat: 1
    },
    {
        id: 'prayer-7',
        category: 'prayer',
        categoryArabic: 'أذكار بعد الصلاة',
        arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ',
        transliteration: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadir, la hawla wa la quwwata illa billah, la ilaha illallah, wa la na\'budu illa iyyah, lahun-ni\'matu wa lahul-fadlu wa lahuth-thana\'ul-hasan, la ilaha illallahu mukhlisina lahud-dina wa law karihal-kafirun',
        translation: 'Il n\'y a de divinité qu\'Allah, Unique sans associé. A Lui la royauté, à Lui la louange, et Il est capable de toute chose. Il n\'y a de force ni de puissance qu\'en Allah. Il n\'y a de divinité qu\'Allah. Nous n\'adorons que Lui. A Lui le bienfait, à Lui la grâce, à Lui la belle louange. Il n\'y a de divinité qu\'Allah, sincères dans notre adoration envers Lui, même si les mécréants détestent cela.',
        reference: 'Muslim 1/415',
        repeat: 1
    },

    // ===== ADHKAR GÉNÉRAUX =====
    {
        id: 'general-1',
        category: 'general',
        categoryArabic: 'أذكار متنوعة',
        arabic: 'لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللهِ',
        transliteration: 'La hawla wa la quwwata illa billah',
        translation: 'Il n\'y a de force ni de puissance qu\'en Allah',
        reference: 'Al-Bukhari, Muslim',
        repeat: 1,
        benefit: 'Trésor du Paradis'
    },
    {
        id: 'general-2',
        category: 'general',
        categoryArabic: 'أذكار متنوعة',
        arabic: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ، سُبْحَانَ اللهِ الْعَظِيمِ',
        transliteration: 'Subhanallahi wa bihamdih, subhanallahil-\'adhim',
        translation: 'Gloire et louange à Allah, Gloire à Allah le Très Grand',
        reference: 'Al-Bukhari, Muslim',
        repeat: 1,
        benefit: 'Deux paroles légères sur la langue, lourdes dans la balance'
    },
    {
        id: 'general-3',
        category: 'general',
        categoryArabic: 'أذكار متنوعة',
        arabic: 'سُبْحَانَ اللهِ، وَالْحَمْدُ لِلهِ، وَلاَ إِلَهَ إِلاَّ اللهُ، وَاللهُ أَكْبَرُ',
        transliteration: 'Subhanallah, walhamdulillah, wa la ilaha illallah, wallahu akbar',
        translation: 'Gloire à Allah, Louange à Allah, Il n\'y a de divinité qu\'Allah, Allah est le Plus Grand',
        reference: 'Muslim',
        repeat: 1,
        benefit: 'Plus aimées d\'Allah que tout ce sur quoi le soleil se lève'
    },
    {
        id: 'general-4',
        category: 'general',
        categoryArabic: 'أذكار متنوعة',
        arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
        transliteration: 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin',
        translation: 'Il n\'y a de divinité que Toi. Gloire à Toi! J\'étais certes du nombre des injustes.',
        reference: 'At-Tirmidhi - Invocation de Younus',
        repeat: 1,
        benefit: 'Invocation de Younus dans le ventre du poisson'
    },
    {
        id: 'general-5',
        category: 'general',
        categoryArabic: 'أذكار متنوعة',
        arabic: 'حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيلُ',
        transliteration: 'Hasbunallahu wa ni\'mal-wakil',
        translation: 'Allah nous suffit, Il est notre meilleur Garant',
        reference: 'Al-Bukhari 4/106',
        repeat: 1,
        benefit: 'Parole d\'Ibrahim jeté dans le feu'
    },

    // ===== NOURRITURE =====
    {
        id: 'food-1',
        category: 'food',
        categoryArabic: 'أذكار الطعام',
        arabic: 'بِسْمِ اللهِ',
        transliteration: 'Bismillah',
        translation: 'Au nom d\'Allah',
        reference: 'Abu Dawud, At-Tirmidhi',
        repeat: 1,
        benefit: 'À dire avant de manger'
    },
    {
        id: 'food-2',
        category: 'food',
        categoryArabic: 'أذكار الطعام',
        arabic: 'بِسْمِ اللهِ أَوَّلَهُ وَآخِرَهُ',
        transliteration: 'Bismillahi awwalahu wa akhirah',
        translation: 'Au nom d\'Allah au début et à la fin',
        reference: 'Abu Dawud, At-Tirmidhi',
        repeat: 1,
        benefit: 'Si on a oublié de dire Bismillah au début'
    },
    {
        id: 'food-3',
        category: 'food',
        categoryArabic: 'أذكار الطعام',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ',
        transliteration: 'Alhamdu lillahil-ladhi at\'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah',
        translation: 'Louange à Allah qui m\'a nourri de ceci et me l\'a accordé sans aucune force ni puissance de ma part.',
        reference: 'Abu Dawud, At-Tirmidhi',
        repeat: 1,
        benefit: 'Ses péchés antérieurs sont pardonnés'
    },
    {
        id: 'food-4',
        category: 'food',
        categoryArabic: 'أذكار الطعام',
        arabic: 'الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلاَ مُوَدَّعٍ، وَلاَ مُسْتَغْنًى عَنْهُ رَبَّنَا',
        transliteration: 'Alhamdulillahi hamdan kathiran tayyiban mubarakan fih, ghayra makfiyyin wa la muwadda\'in wa la mustaghnan \'anhu rabbana',
        translation: 'Louange abondante à Allah, bonne et bénie, dont on ne peut se passer, qu\'on ne peut délaisser et dont on ne peut se suffire, ô notre Seigneur.',
        reference: 'Al-Bukhari 6/214',
        repeat: 1
    },

    // ===== VOYAGE =====
    {
        id: 'travel-1',
        category: 'travel',
        categoryArabic: 'أذكار السفر',
        arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
        transliteration: 'Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin wa inna ila rabbina lamunqalibun',
        translation: 'Gloire à Celui qui nous a soumis ceci alors que nous n\'en étions pas capables. Et c\'est vers notre Seigneur que nous retournerons.',
        reference: 'Muslim 2/978',
        repeat: 1,
        benefit: 'À dire en montant dans un véhicule'
    },
    {
        id: 'travel-2',
        category: 'travel',
        categoryArabic: 'أذكار السفر',
        arabic: 'اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
        transliteration: 'Allahu akbar, Allahu akbar, Allahu akbar. Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin wa inna ila rabbina lamunqalibun',
        translation: 'Allah est le Plus Grand (3 fois). Gloire à Celui qui nous a soumis ceci alors que nous n\'en étions pas capables. Et c\'est vers notre Seigneur que nous retournerons.',
        reference: 'At-Tirmidhi 5/501',
        repeat: 1
    },
    {
        id: 'travel-3',
        category: 'travel',
        categoryArabic: 'أذكار السفر',
        arabic: 'اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى',
        transliteration: 'Allahumma inna nas\'aluka fi safarina hadhal-birra wat-taqwa, wa minal-\'amali ma tarda',
        translation: 'Ô Allah! Nous Te demandons dans ce voyage la piété et la crainte révérencielle, et des œuvres que Tu agrées.',
        reference: 'Muslim 2/978',
        repeat: 1
    },

    // ===== PROTECTION =====
    {
        id: 'protection-1',
        category: 'protection',
        categoryArabic: 'أذكار الحماية',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ',
        transliteration: 'A\'udhu bikalimati-llahit-tammah min kulli shaytanin wa hammah, wa min kulli \'aynin lammah',
        translation: 'Je cherche protection auprès des paroles parfaites d\'Allah contre tout diable et animal nuisible, et contre tout mauvais œil.',
        reference: 'Al-Bukhari 4/119',
        repeat: 1,
        benefit: 'Invocation pour protéger les enfants'
    },
    {
        id: 'protection-2',
        category: 'protection',
        categoryArabic: 'أذكار الحماية',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ الَّتِي لَا يُجَاوِزُهُنَّ بَرٌّ وَلَا فَاجِرٌ مِنْ شَرِّ مَا خَلَقَ وَذَرَأَ وَبَرَأَ',
        transliteration: 'A\'udhu bikalimati-llahit-tammatil-lati la yujawizuhunna barrun wa la fajir, min sharri ma khalaqa, wa dhara\'a, wa bara\'a',
        translation: 'Je cherche protection auprès des paroles parfaites d\'Allah que ni le pieux ni le pervers ne peuvent transgresser, contre le mal de ce qu\'Il a créé, produit et façonné.',
        reference: 'Ahmad 3/419',
        repeat: 1
    },

    // ===== ISTIGHFAR (DEMANDE DE PARDON) =====
    {
        id: 'istighfar-1',
        category: 'istighfar',
        categoryArabic: 'الاستغفار',
        arabic: 'أَسْتَغْفِرُ اللهَ',
        transliteration: 'Astaghfirullah',
        translation: 'Je demande pardon à Allah',
        reference: 'Muslim',
        repeat: 100,
        benefit: 'Le Prophète ﷺ le disait plus de 70 fois par jour'
    },
    {
        id: 'istighfar-2',
        category: 'istighfar',
        categoryArabic: 'الاستغفار',
        arabic: 'أَسْتَغْفِرُ اللهَ وَأَتُوبُ إِلَيْهِ',
        transliteration: 'Astaghfirullaha wa atubu ilayh',
        translation: 'Je demande pardon à Allah et me repens vers Lui',
        reference: 'Al-Bukhari, Muslim',
        repeat: 100
    },
    {
        id: 'istighfar-3',
        category: 'istighfar',
        categoryArabic: 'الاستغفار',
        arabic: 'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
        transliteration: 'Rabbighfir li wa tub \'alayya innaka antat-tawwabur-rahim',
        translation: 'Seigneur! Pardonne-moi et accepte mon repentir. Tu es certes l\'Accueillant au repentir, le Très Miséricordieux.',
        reference: 'Abu Dawud, At-Tirmidhi',
        repeat: 1
    },
    {
        id: 'istighfar-4',
        category: 'istighfar',
        categoryArabic: 'الاستغفار',
        arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ',
        transliteration: 'Allahumma anta rabbi la ilaha illa ant, khalaqtani wa ana \'abduk, wa ana \'ala \'ahdika wa wa\'dika mastata\'t, a\'udhu bika min sharri ma sana\'t, abu\'u laka bini\'matika \'alay, wa abu\'u bidhanbi faghfir li fa innahu la yaghfirudh-dhunuba illa ant',
        translation: 'Ô Allah! Tu es mon Seigneur. Il n\'y a de divinité que Toi. Tu m\'as créé et je suis Ton serviteur. Je suis sur Ton engagement et Ta promesse autant que je le puis. Je cherche refuge auprès de Toi contre le mal que j\'ai fait. Je reconnais devant Toi Ton bienfait à mon égard et je reconnais mon péché devant Toi. Pardonne-moi car nul autre que Toi ne pardonne les péchés.',
        reference: 'Al-Bukhari 7/150',
        repeat: 1,
        benefit: 'Sayyidul Istighfar - Maître de la demande de pardon'
    },
];

// Importer les adhkar supplémentaires
import { EXTENDED_ADHKAR } from './adhkar-extended';

// Combiner toutes les collections
const ALL_ADHKAR = [...ADHKAR_DATA, ...EXTENDED_ADHKAR];

export function getAdhkarByCategory(category: string): Dhikr[] {
    return ALL_ADHKAR.filter(d => d.category === category);
}

export function getAllAdhkar(): Dhikr[] {
    return ALL_ADHKAR;
}

export function getDhikrById(id: string): Dhikr | undefined {
    return ALL_ADHKAR.find(d => d.id === id);
}

// Obtenir le nombre total d'adhkar
export function getTotalAdhkarCount(): number {
    return ALL_ADHKAR.length;
}

