"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Copy, 
  Check, 
  Heart, 
  Book, 
  ArrowLeft,
  ChevronRight,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const DUAS = [
  // Morning Duas
  { category: "Morning", title: "Morning Protection", arabic: "اللّهُـمَّ بِكَ أَصْـبَحْنا وَبِكَ أَمْسَيْنا وَبِكَ نَحْـيا وَبِكَ نَمـوتُ وَإِلَيْكَ النُّـشور", translation: "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the resurrection.", reference: "Abu Dawood" },
  { category: "Morning", title: "Gratitude for a New Day", arabic: "أَصْبَـحْنا وَأَصْـبَحَ الْمُلْكُ للهِ رَبِّ الْعَالَمِينَ", translation: "We have entered a new morning and with it all dominion belongs to Allah, Lord of the worlds.", reference: "Muslim" },
  { category: "Morning", title: "Seeking Protection", arabic: "اللّهُـمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ", translation: "O Allah, I ask You for the goodness of this day.", reference: "Hisn al-Muslim" },
  
  // Evening Duas
  { category: "Evening", title: "Evening Remembrance", arabic: "اللّهُـمَّ بِكَ أَمْسَيْنا وَبِكَ أَصْـبَحْنا", translation: "O Allah, by You we enter the evening and by You we enter the morning.", reference: "Abu Dawood" },
  { category: "Evening", title: "Protection Before Sleep", arabic: "بِاسْمِكَ اللّهُمَّ أَمُوتُ وَأَحْيَا", translation: "In Your name, O Allah, I die and I live.", reference: "Bukhari" },
  
  // Forgiveness
  { category: "Forgiveness", title: "Seeking Forgiveness", arabic: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ", translation: "My Lord, forgive me and accept my repentance.", reference: "Tirmidhi" },
  { category: "Forgiveness", title: "Sayyidul Istighfar", arabic: "اللَّهُمَّ أَنْتَ رَبِّي لا إِلَهَ إِلا أَنْتَ", translation: "O Allah, You are my Lord, none has the right to be worshipped except You.", reference: "Bukhari" },
  
  // Guidance
  { category: "Guidance", title: "Guidance and Steadfastness", arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "Guide us to the straight path.", reference: "Quran 1:6" },
  { category: "Guidance", title: "Increase in Knowledge", arabic: "رَبِّ زِدْنِي عِلْمًا", translation: "My Lord, increase me in knowledge.", reference: "Quran 20:114" },
  
  // Anxiety
  { category: "Anxiety", title: "Relief from Worry", arabic: "اللّهُـمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ", translation: "O Allah, I seek refuge in You from anxiety and sorrow.", reference: "Bukhari" },
  { category: "Anxiety", title: "Trust in Allah", arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", translation: "Allah is sufficient for us, and He is the best disposer of affairs.", reference: "Quran 3:173" },
  
  // Parents
  { category: "Parents", title: "Mercy for Parents", arabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", translation: "My Lord, have mercy upon them as they brought me up when I was small.", reference: "Quran 17:24" },
  
  // Rizq
  { category: "Rizq", title: "Halal Provision", arabic: "اللّهُمَّ اكْفِنِي بِحَلالِكَ عَنْ حَرَامِكَ", translation: "O Allah, suffice me with what You have allowed instead of what You have forbidden.", reference: "Tirmidhi" },
  { category: "Rizq", title: "Blessings in Sustenance", arabic: "اللّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا", translation: "O Allah, bless us in what You have provided for us.", reference: "Musnad Ahmad" },
  
  // Study
  { category: "Study", title: "Ease in Learning", arabic: "رَبِّ اشْرَحْ لِي صَدْرِي", translation: "My Lord, expand for me my chest.", reference: "Quran 20:25" },
  { category: "Study", title: "Beneficial Knowledge", arabic: "اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي", translation: "O Allah, benefit me with what You have taught me.", reference: "Ibn Majah" },
  
  // Patience
  { category: "Patience", title: "Patience and Strength", arabic: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا", translation: "Our Lord, pour upon us patience.", reference: "Quran 2:250" },
  
  // Health
  { category: "Health", title: "Healing Dua", arabic: "اللّهُمَّ اشْفِ أَنْتَ الشَّافِي", translation: "O Allah, cure me, for You are the Healer.", reference: "Bukhari" },
  { category: "Health", title: "Good Health", arabic: "اللَّهُمَّ عَافِنِي فِي بَدَنِي", translation: "O Allah, grant health to my body.", reference: "Abu Dawood" },
  
  // Protection
  { category: "Protection", title: "General Protection", arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ", translation: "I seek refuge in the perfect words of Allah.", reference: "Muslim" },
  { category: "Protection", title: "Protection from Evil Eye", arabic: "أُعِيذُكَ بِكَلِمَاتِ اللَّهِ التَّامَّةِ", translation: "I seek protection for you in the perfect words of Allah.", reference: "Bukhari" },
  
  // Food
  { category: "Food", title: "Before Food", arabic: "بِسْمِ اللَّهِ", translation: "In the name of Allah.", reference: "Abu Dawood" },
  { category: "Food", title: "After Eating", arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا", translation: "Praise be to Allah who fed us.", reference: "Abu Dawood" },
  
  // Travel
  { category: "Travel", title: "Travel Dua", arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا", translation: "Glory is to Him who subjected this to us.", reference: "Quran 43:13" },
  
  // Home
  { category: "Home", title: "Entering Home", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ", translation: "O Allah, I ask You for the best entrance.", reference: "Abu Dawood" },
  { category: "Home", title: "Leaving Home", arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ", translation: "In the name of Allah, I place my trust in Allah.", reference: "Abu Dawood" },
  
  // Gratitude
  { category: "Gratitude", title: "Thankfulness", arabic: "الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ", translation: "All praise belongs to Allah in every condition.", reference: "Ibn Majah" },
  
  // Success
  { category: "Success", title: "Success and Ease", arabic: "اللَّهُمَّ لا سَهْلَ إِلا مَا جَعَلْتَهُ سَهْلًا", translation: "O Allah, there is no ease except in what You make easy.", reference: "Ibn Hibban" },
  
  // Family
  { category: "Family", title: "Righteous Family", arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ", translation: "Our Lord, grant us from our spouses and children comfort to our eyes.", reference: "Quran 25:74" },
  
  // Marriage & Spouse Duas
  { category: "Marriage", title: "Dua for a Righteous Spouse", arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا", translation: "Our Lord, grant us from our spouses and children comfort to our eyes and make us leaders for the righteous.", reference: "Quran 25:74" },
  { category: "Marriage", title: "Marriage Blessings", arabic: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ", translation: "May Allah bless you, shower His blessings upon you, and unite both of you in goodness.", reference: "Abu Dawood" },
  { category: "Marriage", title: "Love Between Spouse", arabic: "اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا وَأَصْلِحْ ذَاتَ بَيْنِنَا", translation: "O Allah, unite our hearts and improve our relationships.", reference: "Abu Dawood" },
  { category: "Marriage", title: "For a Good Life Partner", arabic: "اللَّهُمَّ ارْزُقْنِي زَوْجًا صَالِحًا وَذُرِّيَّةً طَيِّبَةً", translation: "O Allah, grant me a righteous spouse and righteous offspring.", reference: "Dua" },
  { category: "Marriage", title: "Happiness in Marriage", arabic: "اللَّهُمَّ اجْعَلْ بَيْتَنَا مَلِيئًا بِالسَّكِينَةِ وَالْمَوَدَّةِ وَالرَّحْمَةِ", translation: "O Allah, fill our home with peace, love, and mercy.", reference: "Dua" },
  { category: "Marriage", title: "Dua Before Intimacy", arabic: "بِسْمِ اللَّهِ اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا", translation: "In the name of Allah. O Allah, keep Satan away from us and from what You provide us.", reference: "Bukhari" },
  { category: "Marriage", title: "Dua for Pious Children", arabic: "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ", translation: "My Lord, grant me righteous children.", reference: "Quran 37:100" },
  { category: "Marriage", title: "Family Peace", arabic: "اللَّهُمَّ بَارِكْ لَنَا فِي أَهْلِنَا وَأَوْلَادِنَا", translation: "O Allah, bless our family and our children.", reference: "Dua" },
  { category: "Marriage", title: "Protection of Marriage", arabic: "اللَّهُمَّ احْفَظْ زَوْجِي وَاحْفَظْ زَوْجَتِي وَبَارِكْ لَنَا", translation: "O Allah, protect my husband/wife and bless our marriage.", reference: "Dua" },
  { category: "Marriage", title: "Ease in Marriage", arabic: "اللَّهُمَّ يَسِّرْ لِي أَمْرَ زَوَاجِي وَبَارِكْ لِي فِيهِ", translation: "O Allah, make my marriage easy for me and place blessings in it.", reference: "Dua" },
  { category: "Marriage", title: "Dua for Love & Mercy", arabic: "رَبَّنَا أَدْخِلْ عَلَيْنَا الْمَحَبَّةَ وَالرَّحْمَةَ", translation: "Our Lord, place love and mercy between us.", reference: "Dua" },
  { category: "Marriage", title: "Tranquility in Spouse", arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا", translation: "And among His signs is that He created for you spouses so that you may find tranquility in them.", reference: "Quran 30:21" },
  { category: "Marriage", title: "Barakah in Relationship", arabic: "اللَّهُمَّ اجْعَلْ بَيْنَنَا مَوَدَّةً وَرَحْمَةً وَسَعَادَةً", translation: "O Allah, place between us love, mercy, and happiness.", reference: "Dua" },
  { category: "Marriage", title: "For a Blessed Wedding", arabic: "اللَّهُمَّ بَارِكْ هَذَا الزَّوَاجَ وَاجْعَلْهُ سَبَبًا لِلْخَيْرِ", translation: "O Allah, bless this marriage and make it a source of goodness.", reference: "Dua" },
  { category: "Marriage", title: "Loyalty & Understanding", arabic: "اللَّهُمَّ ارْزُقْنَا الصَّبْرَ وَالتَّفَاهُمَ وَالْوُدَّ", translation: "O Allah, grant us patience, understanding, and affection.", reference: "Dua" },

  // Paradise
  { category: "Paradise", title: "Seeking Paradise", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ", translation: "O Allah, I ask You for Paradise.", reference: "Tirmidhi" },
  { category: "Paradise", title: "Protection from Jahannam", arabic: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ", translation: "O Allah, protect me from the Fire.", reference: "Abu Dawood" },
  
  // Others
  { category: "Others", title: "Mercy for the Deceased", arabic: "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ", translation: "O Allah, forgive him and have mercy on him.", reference: "Muslim" },
  { category: "Others", title: "Beneficial Rain", arabic: "اللَّهُمَّ صَيِّبًا نَافِعًا", translation: "O Allah, make it beneficial rain.", reference: "Bukhari" },
  { category: "Masjid", title: "Entering the Mosque", arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", translation: "O Allah, open for me the doors of Your mercy.", reference: "Muslim" },
  { category: "Masjid", title: "Leaving the Mosque", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ", translation: "O Allah, I ask You from Your bounty.", reference: "Muslim" },
  { category: "Difficulties", title: "During Hardship", arabic: "لا إِلَهَ إِلا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", translation: "There is no god except You; glory be to You, indeed I was among the wrongdoers.", reference: "Quran 21:87" },
  { category: "Others", title: "Love and Nearness to Allah", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ حُبَّكَ", translation: "O Allah, I ask You for Your love.", reference: "Tirmidhi" },
  { category: "Character", title: "Beautiful Manners", arabic: "اللَّهُمَّ اهْدِنِي لِأَحْسَنِ الْأَخْلَاقِ", translation: "O Allah, guide me to the best character.", reference: "Muslim" },
  { category: "Others", title: "Acceptance of Deeds", arabic: "رَبَّنَا تَقَبَّلْ مِنَّا", translation: "Our Lord, accept from us.", reference: "Quran 2:127" },
  { category: "Guidance", title: "Noor and Guidance", arabic: "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا", translation: "O Allah, place light in my heart.", reference: "Bukhari" },

  // Salah (Prayer) Duas
  { category: "Salah", title: "Opening Dua (Subhanaka)", arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ", translation: "Glory is to You O Allah and praise. Blessed is Your Name, exalted is Your Majesty, and there is no god besides You.", reference: "Abu Dawood" },
  { category: "Salah", title: "Wajjahtu Dua", arabic: "وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ لَا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ", translation: "I have turned my face sincerely towards the One who created the heavens and the earth... Indeed, my prayer, sacrifice, life, and death are for Allah.", reference: "Muslim" },
  { category: "Salah", title: "Ta’awwudh", arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", translation: "I seek refuge in Allah from the accursed Satan.", reference: "Quran" },
  { category: "Salah", title: "Tasmiyah", arabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ", translation: "In the name of Allah, the Most Merciful, the Most Compassionate.", reference: "Quran" },
  { category: "Salah", title: "Dua in Ruku", arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ", translation: "Glory is to my Lord, the Most Great.", reference: "Muslim" },
  { category: "Salah", title: "Qaumah (After Ruku)", arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ رَبَّنَا وَلَكَ الْحَمْدُ", translation: "Allah hears those who praise Him. Our Lord, all praise belongs to You.", reference: "Bukhari" },
  { category: "Salah", title: "Sujood Dua", arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى", translation: "Glory is to my Lord, the Most High.", reference: "Muslim" },
  { category: "Salah", title: "Between Two Sujoods", arabic: "رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَعَافِنِي وَارْزُقْنِي", translation: "My Lord, forgive me, have mercy on me, guide me, grant me health, and provide for me.", reference: "Abu Dawood" },
  { category: "Salah", title: "Tashahhud (Attahiyyat)", arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", translation: "All greetings, prayers, and good things belong to Allah. Peace be upon you, O Prophet...", reference: "Bukhari" },
  { category: "Salah", title: "Salawat Ibrahimiyyah", arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ", translation: "O Allah, send prayers upon Muhammad and the family of Muhammad as You sent prayers upon Ibrahim...", reference: "Bukhari" },
  { category: "Salah", title: "Final Dua Before Salam", arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", translation: "Our Lord, give us goodness in this world and goodness in the Hereafter and protect us from the punishment of the Fire.", reference: "Bukhari" },
];

const CATEGORIES = ["All", "Salah", "Morning", "Evening", "Marriage", "Forgiveness", "Guidance", "Anxiety", "Parents", "Rizq", "Study", "Patience", "Health", "Protection", "Food", "Travel", "Home", "Gratitude", "Success", "Family", "Paradise", "Masjid", "Difficulties", "Character", "Others"];

export default function DuaPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const filteredDuas = DUAS.filter(dua => {
    const matchesSearch = dua.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dua.translation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || dua.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background islamic-pattern py-24 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-12 group">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>

        <div className="flex flex-col lg:flex-row items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-bold border border-accent/20 mb-6"
            >
              <Heart className="w-4 h-4 fill-current" />
              Supplications for every moment
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-primary mb-6">
              Daily <span className="text-accent italic font-amiri">Duas</span>
            </h1>
            <p className="text-lg text-foreground/60">
              A curated collection of authentic supplications from the Quran and Sunnah to enrich your daily worship.
            </p>
          </div>

          <div className="w-full lg:w-96">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
              <input
                type="text"
                placeholder="Search by title or meaning..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-card border border-border/50 rounded-2xl py-4 pl-12 pr-6 shadow-xl shadow-primary/5 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-bold transition-all border",
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                  : "bg-card border-border/50 text-foreground/60 hover:border-primary/30"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dua Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredDuas.map((dua, index) => (
              <motion.div
                key={index}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative flex flex-col bg-card border border-border/50 rounded-[2rem] p-6 hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-xl -translate-y-1/2 translate-x-1/2" />
                
                <div className="relative flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 bg-accent/10 text-accent text-[9px] font-black uppercase tracking-widest rounded-full border border-accent/20">
                      {dua.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => copyToClipboard(`${dua.arabic}\n${dua.translation}`, index)}
                        className="p-1.5 rounded-lg bg-background border border-border/50 text-foreground/40 hover:text-primary transition-all"
                      >
                        {copiedId === index ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-primary mb-6 tracking-tight group-hover:text-accent transition-colors line-clamp-1">
                    {dua.title}
                  </h3>

                  <div className="space-y-6">
                    <div className="font-amiri text-2xl text-right leading-relaxed text-primary">
                      {dua.arabic}
                    </div>

                    <div className="space-y-2">
                      <div className="text-[9px] font-black uppercase tracking-[0.2em] text-foreground/20">Meaning</div>
                      <p className="text-sm text-foreground/70 leading-relaxed italic border-l-2 border-accent/20 pl-4 line-clamp-3">
                        {dua.translation}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[9px] font-bold text-foreground/30 uppercase tracking-widest">
                    <Book className="w-3 h-3" />
                    {dua.reference}
                  </div>
                  <ChevronRight className="w-4 h-4 text-accent/20 group-hover:text-accent transition-all group-hover:translate-x-1" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
