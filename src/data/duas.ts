export type Dua = {
  title: string;
  audio?: string;
  keywords: string;
  category: string;
  arabic: string;
  pronunciation: string;
  english: string;
  danish: string;
  source: string;
  url: string;
};

const sleep = { source: 'Sahih al-Bukhari 6324', url: 'https://sunnah.com/bukhari:6324' };
const food = { source: 'Sunan Abi Dawud 3767', url: 'https://sunnah.com/abudawud:3767' };
const mosque = { source: 'Sahih Muslim 713a', url: 'https://sunnah.com/muslim:713a' };

export const duas: Dua[] = [
  {
    category: 'Daily', title: 'Waking up', keywords: 'morgen vågne vågner morning hverdag',
    audio: '/audios/duas/waking-up-dua.m4a',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ',
    pronunciation: 'Al-ḥamdu lillāhi alladhī aḥyānā baʿda mā amātanā, wa ilayhi n-nushūr.',
    english: 'All praise belongs to Allah, who gave us life after causing us to die. To Him we will be raised.',
    danish: 'Al lovprisning tilkommer Allah, som gav os livet tilbage, efter at Han lod os dø. Til Ham skal vi genopstå.',
    ...sleep,
  },
  {
    category: 'Daily', title: 'Leaving home', keywords: 'hjem hjemmefra ud arbejde departure work hverdag',
    arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    pronunciation: 'Bismillāh, tawakkaltu ʿalā Allāh, lā ḥawla wa lā quwwata illā billāh.',
    english: 'In the name of Allah. I put my trust in Allah. There is no power or strength except through Allah.',
    danish: 'I Allahs navn. Jeg sætter min lid til Allah. Der er ingen magt eller styrke uden ved Allah.',
    source: 'Sunan Abi Dawud 5095', url: 'https://sunnah.com/abudawud:5095',
  },
  {
    category: 'Daily', title: 'Before sleep', keywords: 'sove søvn aften nat bedtime hverdag',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    pronunciation: 'Bismika Allāhumma amūtu wa aḥyā.',
    english: 'In Your name, O Allah, I die and I live.',
    danish: 'I Dit navn, Allah, dør jeg og lever jeg.',
    ...sleep,
  },
  {
    category: 'Daily', title: 'Good in this life and the next', keywords: 'hverdag dunya akhirah',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    pronunciation: 'Rabbanā ātinā fi d-dunyā ḥasanatan wa fi l-ākhirati ḥasanatan wa qinā ʿadhāba n-nār.',
    english: 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    danish: 'Vor Herre, giv os det gode i denne verden og i det hinsides, og beskyt os mod Ildens straf.',
    source: 'Quran 2:201', url: 'https://quran.com/2/201',
  },
  {
    category: 'Meals', title: 'Before eating', keywords: 'mad spise måltid food',
    arabic: 'بِسْمِ اللَّهِ', pronunciation: 'Bismillāh.',
    english: 'In the name of Allah.', danish: 'I Allahs navn.',
    ...food,
  },
  {
    category: 'Meals', title: 'If you forgot to say Bismillah', keywords: 'mad spise glemt måltid eating food',
    arabic: 'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ',
    pronunciation: 'Bismillāhi awwalahu wa ākhirah.',
    english: 'In the name of Allah, at the beginning and the end of this meal.',
    danish: 'I Allahs navn, ved begyndelsen og slutningen af dette måltid.',
    ...food,
  },
  {
    category: 'Bathroom', title: 'Before entering the toilet', keywords: 'toiletbesøg før wc',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
    pronunciation: 'Allāhumma innī aʿūdhu bika mina l-khubuthi wa l-khabāʾith.',
    english: 'O Allah, I seek Your protection from male and female evil spirits.',
    danish: 'Allah, jeg søger Din beskyttelse mod onde ånder af begge køn.',
    source: 'Sahih al-Bukhari 142', url: 'https://sunnah.com/bukhari:142',
  },
  {
    category: 'Bathroom', title: 'After leaving the toilet', keywords: 'toiletbesøg efter wc',
    arabic: 'غُفْرَانَكَ', pronunciation: 'Ghufrānak.',
    english: 'I ask for Your forgiveness.', danish: 'Jeg beder Dig om tilgivelse.',
    source: 'Sunan Abi Dawud 30', url: 'https://sunnah.com/abudawud:30',
  },
  {
    category: 'Work & study', title: 'Seeking knowledge', keywords: 'arbejde studie skole eksamen exam',
    arabic: 'رَبِّ زِدْنِي عِلْمًا', pronunciation: 'Rabbi zidnī ʿilmā.',
    english: 'My Lord, increase my knowledge.', danish: 'Min Herre, giv mig mere viden.',
    source: 'Quran 20:114', url: 'https://quran.com/20/114',
  },
  {
    category: 'Work & study', title: 'For ease and clear speech', keywords: 'arbejde studie møde tale præsentation eksamen presentation meeting exam',
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي، يَفْقَهُوا قَوْلِي',
    pronunciation: 'Rabbi shraḥ lī ṣadrī, wa yassir lī amrī, waḥlul ʿuqdatan min lisānī, yafqahū qawlī.',
    english: 'My Lord, open my heart, make my task easy and loosen the knot in my tongue so they may understand what I say.',
    danish: 'Min Herre, åbn mit hjerte, gør min opgave let og løs knuden på min tunge, så de kan forstå, hvad jeg siger.',
    source: 'Quran 20:25–28', url: 'https://quran.com/20/25-28',
  },
  {
    category: 'Mosque', title: 'Entering the mosque', keywords: 'masjid moské ind',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    pronunciation: 'Allāhumma ftaḥ lī abwāba raḥmatik.',
    english: 'O Allah, open the doors of Your mercy for me.',
    danish: 'Allah, åbn Din barmhjertigheds døre for mig.',
    ...mosque,
  },
  {
    category: 'Mosque', title: 'Leaving the mosque', keywords: 'masjid moské ud',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    pronunciation: 'Allāhumma innī asʾaluka min faḍlik.',
    english: 'O Allah, I ask You for Your bounty.',
    danish: 'Allah, jeg beder Dig om en del af Din gavmildhed.',
    ...mosque,
  },
];

export const categories = [...new Set(duas.map(dua => dua.category))];

function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670ʿʾ]/g, '');
}

export function findDuas(category: string, query: string) {
  const terms = normalize(query.trim()).split(/\s+/);
  return duas.filter(dua => {
    if (category !== 'All' && category !== dua.category) return false;
    const text = normalize(Object.values(dua).join(' '));
    return terms.every(term => text.includes(term));
  });
}
