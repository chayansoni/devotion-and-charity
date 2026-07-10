import { Language, NavdurgaForm, ReviewData, OfferingType, Temple } from "./types";

export const NAVDURGA_FORMS_TRANSLATED: Record<Language, NavdurgaForm[]> = {
  hindi: [
    {
      name: "माता शैलपुत्री",
      hindiName: "प्रथम स्वरूप",
      mantra: "ॐ देवी शैलपुत्र्यै नमः",
      significance: "हिमालय की पुत्री, जो दृढ़ संकल्प, शक्ति और आध्यात्मिक यात्रा की शुरुआत का प्रतीक हैं।",
      color: "from-amber-500 to-yellow-600"
    },
    {
      name: "माता ब्रह्मचारिणी",
      hindiName: "द्वितीय स्वरूप",
      mantra: "ॐ देवी ब्रह्मचारिण्यै नमः",
      significance: "तपस्या की साधिका, जो शांति, अनुग्रह, सर्वोच्च समर्पण और अथक भक्ति का प्रतिनिधित्व करती हैं।",
      color: "from-emerald-500 to-teal-600"
    },
    {
      name: "माता चंद्रघंटा",
      hindiName: "तृतीय स्वरूप",
      mantra: "ॐ देवी चंद्रघंटायै नमः",
      significance: "ब्रह्मांडीय ध्वनि और साहस की देवी। वह घंटे के आकार का अर्धचंद्र धारण करती हैं, जो नकारात्मक शक्तियों को दूर भगाता है।",
      color: "from-orange-500 to-red-600"
    },
    {
      name: "माता कूष्माण्डा",
      hindiName: "चतुर्थ स्वरूप",
      mantra: "ॐ देवी कूष्माण्डायै नमः",
      significance: "वह रचनात्मक शक्ति जिसने अपनी मंद मुस्कान से अंधकारमय ब्रह्मांड को आलोकित किया और सृष्टि में जीवन लाया।",
      color: "from-amber-600 to-orange-600"
    },
    {
      name: "माता स्कंदमाता",
      hindiName: "पंचम स्वरूप",
      mantra: "ॐ देवी स्कन्दमातायै नमः",
      significance: "स्कंद (कार्तिकेय) की माता। वह मातृत्व करुणा, सुरक्षात्मक शक्ति और परम समृद्धि का प्रतिनिधित्व करती हैं।",
      color: "from-yellow-500 to-amber-600"
    },
    {
      name: "माता कात्यायनी",
      hindiName: "षष्ठ स्वरूप",
      mantra: "ॐ देवी कात्यायन्यै नमः",
      significance: "दिव्य मां का उग्र योद्धा स्वरूप, जो बुराई का विनाश और धर्म की स्थापना करने वाली हैं।",
      color: "from-red-500 to-rose-600"
    },
    {
      name: "माता कालरात्रि",
      hindiName: "सप्तम स्वरूप",
      mantra: "ॐ देवी कालरात्र्यै नमः",
      significance: "भय, अज्ञान और अंधकार का नाश करने वाली शक्तिशाली देवी। वह भक्तों को निर्भयता प्रदान करती हैं (शुभंकारी)।",
      color: "from-slate-700 to-zinc-900"
    },
    {
      name: "माता महागौरी",
      hindiName: "अष्टम स्वरूप",
      mantra: "ॐ देवी महागौर्यै नमः",
      significance: "परम पवित्रता की प्रतीक, जो गहरी शांति, उपचार ऊर्जा और पूर्ण निर्मलता से चमकती हैं।",
      color: "from-rose-400 to-purple-500"
    },
    {
      name: "माता सिद्धिदात्री",
      hindiName: "नवम स्वरूप",
      mantra: "ॐ देवी सिद्धिदात्र्यै नमः",
      significance: "रहस्यमयी शक्तियों (सिद्धियों) और पूर्णता की परम प्रदाता। वह आध्यात्मिक पूर्णता का प्रतिनिधित्व करती हैं।",
      color: "from-indigo-500 to-purple-600"
    }
  ],
  marathi: [
    {
      name: "माता शैलपुत्री",
      hindiName: "पहिले स्वरूप",
      mantra: "ॐ देवी शैलपुत्र्यै नमः",
      significance: "हिमालयाची कन्या, जी दृढ निश्चय, शक्ती आणि आध्यात्मिक प्रवासाच्या आरंभाचे प्रतीक आहे.",
      color: "from-amber-500 to-yellow-600"
    },
    {
      name: "माता ब्रह्मचारिणी",
      hindiName: "दुसरे स्वरूप",
      mantra: "ॐ देवी ब्रह्मचारिण्यै नमः",
      significance: "तपश्चर्येची साधिका, जी शांतता, कृपा, सर्वोच्च समर्पण आणि अथक भक्तीचे प्रतिनिधित्व करते.",
      color: "from-emerald-500 to-teal-600"
    },
    {
      name: "माता चंद्रघंटा",
      hindiName: "तिसरे स्वरूप",
      mantra: "ॐ देवी चंद्रघंटायै नमः",
      significance: "ब्रह्मांडीय ध्वनी आणि धैर्याची देवी. ती घंट्यासारखा अर्धचंद्र धारण करते, जी नकारात्मक शक्तींना दूर पळवते.",
      color: "from-orange-500 to-red-600"
    },
    {
      name: "माता कूष्माण्डा",
      hindiName: "चौथे स्वरूप",
      mantra: "ॐ देवी कूष्माण्डायै नमः",
      significance: "ती सर्जनशील शक्ती जिने आपल्या मंद हास्याने अंधकारमय ब्रह्मांड प्रकाशित केले आणि सृष्टीत जीवन आणले.",
      color: "from-amber-600 to-orange-600"
    },
    {
      name: "माता स्कंदमाता",
      hindiName: "पाचवे स्वरूप",
      mantra: "ॐ देवी स्कन्दमातायै नमः",
      significance: "स्कंद (कार्तिकेय) ची माता. ती मातृत्व करुणा, संरक्षणात्मक शक्ती आणि परम समृद्धीचे प्रतिनिधित्व करते.",
      color: "from-yellow-500 to-amber-600"
    },
    {
      name: "माता कात्यायनी",
      hindiName: "सहावे स्वरूप",
      mantra: "ॐ देवी कात्यायन्यै नमः",
      significance: "दिव्य मातेचे उग्र योद्धा स्वरूप, जी वाईट शक्तींचा नाश आणि धर्माची स्थापना करणारी आहे.",
      color: "from-red-500 to-rose-600"
    },
    {
      name: "माता कालरात्रि",
      hindiName: "सातवे स्वरूप",
      mantra: "ॐ देवी कालरात्र्यै नमः",
      significance: "भय, अज्ञान आणि अंधाराचा नाश करणारी शक्तिशाली देवी. ती भक्तांना निर्भयता प्रदान करते (शुभंकारी).",
      color: "from-slate-700 to-zinc-900"
    },
    {
      name: "माता महागौरी",
      hindiName: "आठवे स्वरूप",
      mantra: "ॐ देवी महागौर्यै नमः",
      significance: "परम पवित्रतेचे प्रतीक, जी खोल शांतता, उपचार ऊर्जा आणि पूर्ण निर्मळतेने चमकते.",
      color: "from-rose-400 to-purple-500"
    },
    {
      name: "माता सिद्धिदात्री",
      hindiName: "नववे स्वरूप",
      mantra: "ॐ देवी सिद्धिदात्र्यै नमः",
      significance: "रहस्यमय शक्ती (सिद्धी) आणि परिपूर्णतेची परम प्रदाता. ती आध्यात्मिक परिपूर्णतेचे प्रतिनिधित्व करते.",
      color: "from-indigo-500 to-purple-600"
    }
  ],
  english: [
    {
      name: "Mata Shailaputri",
      hindiName: "1st Form",
      mantra: "Om Devi Shailaputryai Namah",
      significance: "Daughter of the Himalayas, embodying strength, commitment, and starting spiritual journeys with firm determination.",
      color: "from-amber-500 to-yellow-600"
    },
    {
      name: "Mata Brahmacharini",
      hindiName: "2nd Form",
      mantra: "Om Devi Brahmacharinyai Namah",
      significance: "The seeker of penance, representing peace, grace, supreme dedication, and untiring devotion.",
      color: "from-emerald-500 to-teal-600"
    },
    {
      name: "Mata Chandraghanta",
      hindiName: "3rd Form",
      mantra: "Om Devi Chandraghantayai Namah",
      significance: "Goddess of cosmic sound and courage. She wears a half-moon shaped like a bell, driving away negative energies.",
      color: "from-orange-500 to-red-600"
    },
    {
      name: "Mata Kushmanda",
      hindiName: "4th Form",
      mantra: "Om Devi Kushmandayai Namah",
      significance: "The creative power that ignited the dark cosmos with a subtle smile, bringing life and light into existence.",
      color: "from-amber-600 to-orange-600"
    },
    {
      name: "Mata Skandamata",
      hindiName: "5th Form",
      mantra: "Om Devi Skandamatayai Namah",
      significance: "The mother of Skanda (Kartikeya). She represents maternal compassion, protective strength, and ultimate abundance.",
      color: "from-yellow-500 to-amber-600"
    },
    {
      name: "Mata Katyayani",
      hindiName: "6th Form",
      mantra: "Om Devi Katyayanyai Namah",
      significance: "The fierce warrior form of the Divine Mother, destroyer of evil forces, representing victory and righteous action.",
      color: "from-red-500 to-rose-600"
    },
    {
      name: "Mata Kalaratri",
      hindiName: "7th Form",
      mantra: "Om Devi Kalaratryai Namah",
      significance: "The powerful, dark destroyer of fear, ignorance, and darkness. She bestows fearlessness (Shubhankari).",
      color: "from-slate-700 to-zinc-900"
    },
    {
      name: "Mata Mahagauri",
      hindiName: "8th Form",
      mantra: "Om Devi Mahagauryai Namah",
      significance: "The symbol of supreme purity, glowing with deep peace, healing energies, and absolute serenity.",
      color: "from-rose-400 to-purple-500"
    },
    {
      name: "Mata Siddhidatri",
      hindiName: "9th Form",
      mantra: "Om Devi Siddhidatryai Namah",
      significance: "The supreme giver of mystic powers (Siddhis) and fulfillment. She represents spiritual perfection and enlightenment.",
      color: "from-indigo-500 to-purple-600"
    }
  ]
};

export const OFFERINGS_TRANSLATED: Record<Language, OfferingType[]> = {
  hindi: [
    { id: "flower_rose", name: "लाल गुलाब", hindiName: "गुलाब पुष्प", icon: "🌹", soundFrequency: 523.25 },
    { id: "flower_marigold", name: "गेंदे की माला", hindiName: "गेंदा पुष्प", icon: "🌼", soundFrequency: 587.33 },
    { id: "sweet_laddu", name: "केसरिया लड्डू", hindiName: "केसरिया मोदक", icon: "🟡", soundFrequency: 659.25 },
    { id: "coconut", name: "श्रीफल नारियल", hindiName: "श्रीफल", icon: "🥥", soundFrequency: 698.46 }
  ],
  marathi: [
    { id: "flower_rose", name: "लाल गुलाब", hindiName: "गुलाब पुष्प", icon: "🌹", soundFrequency: 523.25 },
    { id: "flower_marigold", name: "झेंडूची माळ", hindiName: "झेंडू पुष्प", icon: "🌼", soundFrequency: 587.33 },
    { id: "sweet_laddu", name: "केशरी लाडू", hindiName: "केशरी मोदक", icon: "🟡", soundFrequency: 659.25 },
    { id: "coconut", name: "श्रीफळ नारळ", hindiName: "श्रीफळ", icon: "🥥", soundFrequency: 698.46 }
  ],
  english: [
    { id: "flower_rose", name: "Red Rose", hindiName: "Gulab", icon: "🌹", soundFrequency: 523.25 },
    { id: "flower_marigold", name: "Marigold Garland", hindiName: "Genda", icon: "🌼", soundFrequency: 587.33 },
    { id: "sweet_laddu", name: "Saffron Laddu", hindiName: "Laddu", icon: "🟡", soundFrequency: 659.25 },
    { id: "coconut", name: "Shripal (Coconut)", hindiName: "Nariyal", icon: "🥥", soundFrequency: 698.46 }
  ]
};

export const BLESSING_MANTRAS_TRANSLATED: Record<Language, { sanskrit: string; translation: string }[]> = {
  hindi: [
    {
      sanskrit: "सर्वमंगल मांगल्ये शिवे सर्वार्थ साधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥",
      translation: "जो सभी मंगलों में मंगल है, कल्याणकारी है, सब पुरुषार्थों को सिद्ध करने वाली है; उस शरण लेने योग्य, गौरी नारायणी को नमस्कार है।"
    },
    {
      sanskrit: "या देवी सर्वभूतेषु शक्ति-रूपेण संस्थिता। नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥",
      translation: "जो देवी सभी प्राणियों में शक्ति के रूप में स्थित हैं, उन्हें बार-बार नमस्कार है।"
    },
    {
      sanskrit: "या देवी सर्वभूतेषु शान्ति-रूपेण संस्थिता। नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥",
      translation: "जो देवी सभी प्राणियों में शांति के रूप में स्थित हैं, उन्हें बार-बार नमस्कार है।"
    },
    {
      sanskrit: "दुर्गे स्मृता हरसि भीतिमशेषजन्तोः स्वस्थैः स्मृता मतिमतीव शुभां ददासि।",
      translation: "हे माँ दुर्गे! स्मरण करने पर आप समस्त जीवों का भय हर लेती हैं और स्वस्थ व्यक्तियों द्वारा स्मरण करने पर परम शुभ बुद्धि प्रदान करती हैं।"
    }
  ],
  marathi: [
    {
      sanskrit: "सर्वमंगल मांगल्ये शिवे सर्वार्थ साधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥",
      translation: "जी सर्व मंगलांमध्ये मंगल आहे, कल्याणकारी आहे, सर्व पुरुषार्थ सिद्ध करणारी आहे; त्या शरण जाण्यास योग्य गौरी नारायणीला नमस्कार असो."
    },
    {
      sanskrit: "या देवी सर्वभूतेषु शक्ति-रूपेण संस्थिता। नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥",
      translation: "जी देवी सर्व प्राण्यांमध्ये शक्तीच्या रूपात स्थित आहे, तिला वारंवार नमस्कार असो."
    },
    {
      sanskrit: "या देवी सर्वभूतेषु शान्ति-रूपेण संस्थिता। नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥",
      translation: "जी देवी सर्व प्राण्यांमध्ये शांततेच्या रूपात स्थित आहे, तिला वारंवार नमस्कार असो."
    },
    {
      sanskrit: "दुर्गे स्मृता हरसि भीतिमशेषजन्तोः स्वस्थैः स्मृता मतिमतीव शुभां ददासि।",
      translation: "हे दुर्गा माते! संकटाच्या वेळी स्मरण केल्यास तू सर्व जीवांचे भय दूर करतेस आणि निरोगी व्यक्तींनी स्मरण केल्यास परम शुभ बुद्धी प्रदान करतेस."
    }
  ],
  english: [
    {
      sanskrit: "सर्वमंगल मांगल्ये शिवे सर्वार्थ साधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥",
      translation: "She who is the auspiciousness of all auspiciousness, the consort of Shiva, the fulfiller of all desires, the protector, Gouri Narayani, we bow to You."
    },
    {
      sanskrit: "या देवी सर्वभूतेषु शक्ति-रूपेण संस्थिता। नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥",
      translation: "To the Goddess who dwells in all beings as the form of pure Energy (Shakti), we bow to Her, we bow to Her, we bow to Her, repeatedly."
    },
    {
      sanskrit: "या देवी सर्वभूतेषु शान्ति-रूपेण संस्थिता। नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥",
      translation: "To the Divine Mother who dwells in all beings in the form of deep Peace (Shanti), we bow to Her, we bow to Her, we bow to Her."
    },
    {
      sanskrit: "दुर्गे स्मृता हरसि भीतिमशेषजन्तोः स्वस्थैः स्मृता मतिमतीव शुभां ददासि।",
      translation: "Remembered in difficulties, You remove fear from all living beings. Remembered by the healthy, You bestow supreme intellect and auspicious thoughts."
    }
  ]
};

export const TEMPLE_TRANSLATIONS: Record<Language, Temple> = {
  hindi: {
    id: "sendhwa",
    name: "बड़ी बिजासन माता मंदिर सेंधवा",
    hindiName: "जय मां बड़ी बिजासन धाम सेंधवा",
    slogan: "सतपुड़ा की पावन कुलदेवी देवभूमि धाम",
    description: "मध्यप्रदेश और महाराष्ट्र की सीमा पर खूबसूरत सतपुड़ा पहाड़ियों के बीच राष्ट्रीय राजमार्ग 3 (ए.बी. रोड) पर स्थित, बड़ी बिजासनी माता मंदिर एक अत्यंत प्राचीन और दिव्य शक्तिपीठ है। यह क्षेत्र के लाखों परिवारों की आराध्य कुलदेवी हैं, जहाँ प्रतिदिन हजारों यात्रियों और स्थानीय भक्तों को माता का आशीर्वाद प्राप्त होता है। यहाँ प्राकृतिक सौंदर्य और दिव्य स्पंदन मिलकर मन को अलौकिक शांति प्रदान करते हैं।",
    bannerImage: "https://images.unsplash.com/photo-1545231027-63b3f16260cd?q=80&w=1600&auto=format&fit=crop",
    address: "राष्ट्रीय राजमार्ग 3 (ए.बी. रोड), मड़सिंग्या, सेंधवा, मध्य प्रदेश 451666",
    plusCode: "H382+979 मड़सिंग्या, सेंधवा, मध्य प्रदेश",
    phone: "091250 75813",
    elevation: "सतपुड़ा पर्वत घाट और वादियां",
    ratingScore: 4.6,
    ratingCount: 1841,
    subTemples: ["श्री बटुक भैरव मंदिर", "वीर हनुमान मंदिर", "मां बिजासन मूल गर्भगृह"],
    googleMapsUrl: "https://maps.google.com/?q=Badi+Bijasan+Mata+Mandir+Sendhwa",
    lakeViewOrNearbyUrl: "https://maps.google.com/?q=Shri+Batuk+Bhairav+Mandir+Sendhwa",
    lakeViewOrNearbyLabel: "बटुक भैरव मंदिर मार्ग",
    deitiesImage: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop",
    shikharaImage: "https://images.unsplash.com/photo-1609137144814-6101c463ef18?q=80&w=1200&auto=format&fit=crop",
    tips: [
      "यात्री आराम के लिए ट्रस्ट परिसर में न्यूनतम शुल्क (₹400 - ₹800) पर सुरक्षित कमरे व भक्त निवास बुक कर सकते हैं।",
      "मुख्य द्वार पर वरिष्ठ नागरिकों के लिए व्हीलचेयर उपलब्ध है; पूछताछ कार्यालय में संपर्क करें।",
      "मुख्य मंदिर परिसर में ही स्थित अत्यंत जाग्रत 'श्री बटुक भैरव मंदिर' के दर्शन करना न भूलें।"
    ],
    highlights: [
      {
        title: "मंदिर का समय",
        description: "प्रतिदिन सुबह 6:00 बजे से रात 9:00 बजे तक। सुबह की आरती: 6:30 बजे | संध्या महाआरती: 7:30 बजे।",
        iconName: "clock"
      },
      {
        title: "विशेष पर्व व मेले",
        description: "बुधवार, रविवार और दशहरा के दिन यहाँ भव्य मेला और विशाल भंडारा आयोजित होता है। दशहरा पर्व पर विशेष श्रृंगार होता है।",
        iconName: "calendar"
      },
      {
        title: "भक्त निवास एवं भोजन",
        description: "साफ-सुथरे भक्त निवास कमरे, हॉल और रियायती दरों पर सात्विक भोजन की उत्तम व्यवस्था है।",
        iconName: "home"
      },
      {
        title: "दिव्यांग सुगमता",
        description: "वरिष्ठ नागरिकों और दिव्यांगों के लिए रैंप की उत्तम सुविधा तथा व्हीलचेयर सहायता गेट पर निःशुल्क उपलब्ध है।",
        iconName: "shield"
      }
    ],
    busyTimes: [
      { hour: "6:00 AM", busyLevel: 25, text: "शांत और पावन सुबह (महाआरती)" },
      { hour: "9:00 AM", busyLevel: 40, text: "मध्यम भीड़ (राजमार्ग यात्री)" },
      { hour: "12:00 PM", busyLevel: 55, text: "मध्याह्न भोग व दर्शन" },
      { hour: "3:00 PM", busyLevel: 35, text: "शांत दोपहर" },
      { hour: "6:00 PM", busyLevel: 80, text: "संध्या आरती (भक्तों की भारी भीड़)" },
      { hour: "9:00 PM", busyLevel: 45, text: "शयन आरती एवं मंदिर विश्राम" }
    ],
    reviews: [
      {
        author: "प्रीतम पाटिल (Pritam Patil)",
        isLocalGuide: true,
        reviewsCount: 154,
        photosCount: 2409,
        rating: 5,
        timeAgo: "2 महीने पहले",
        text: "साक्षात मां दुर्गा का रूप बड़ी बिजासन माता की जय! हमारी कुलदेवी होने के कारण हम नियमित रूप से यहाँ आते हैं। ट्रस्ट द्वारा की गई व्यवस्था और मंदिर परिसर की स्वच्छता अत्यंत सराहनीय है। अद्भुत सकारात्मक ऊर्जा!"
      },
      {
        author: "राहुल वानखेड़े (Rahul Vankhede)",
        isLocalGuide: true,
        reviewsCount: 29,
        photosCount: 9,
        rating: 5,
        timeAgo: "5 महीने पहले",
        text: "अत्यंत पवित्र मंदिर, परिवार के साथ समय बिताने के लिए उत्तम स्थान। भक्तों के ठहरने के लिए ₹400-₹800 में सुरक्षित कमरे उपलब्ध हैं। हाईवे यात्रियों के लिए बहुत सुविधाजनक।"
      },
      {
        author: "सचिन करण (Sachin Karan)",
        isLocalGuide: true,
        reviewsCount: 70,
        photosCount: 154,
        rating: 5,
        timeAgo: "2 महीने पहले",
        text: "🙏 जय बड़ी बिजासनी माता की 🙏 यह एक अत्यंत दिव्य स्थान है। यहाँ आते ही मन को परम शांति और सकारात्मक ऊर्जा प्राप्त होती है। माता के दर्शन से मन हर्षित हो उठता है।"
      },
      {
        author: "विजय राठौर (Vijay Rathore)",
        isLocalGuide: false,
        rating: 4,
        timeAgo: "1 महीना पहले",
        text: "सेंधवा घाटों और सतपुड़ा की पहाड़ियों के बीच बसा यह सुंदर धाम पार्किंग, भोजन और रहने के लिए उत्तम धर्मशाला से युक्त है। बहुत ही शांत और आध्यात्मिक।"
      },
      {
        author: "स्नेहल शाह (Snehal Shah)",
        isLocalGuide: true,
        reviewsCount: 42,
        rating: 5,
        timeAgo: "3 महीने पहले",
        text: "हाईवे पर यात्रा करते समय रुकने का सबसे बेहतरीन आध्यात्मिक स्थान। सतपुड़ा की वादियों में स्थित माँ के इस पावन धाम में अलौकिक शक्ति महसूस होती है। जय माता दी!"
      }
    ]
  },
  marathi: {
    id: "sendhwa",
    name: "मोठी बिजासन माता मंदिर सेंधवा",
    hindiName: "जय मां मोठी बिजासन धाम सेंधवा",
    slogan: "सातपुड्याची पावन कुलदेवी देवभूमी धाम",
    description: "मध्य प्रदेश आणि महाराष्ट्र सीमेवर सुंदर सातपुडा डोंगररांगांमध्ये राष्ट्रीय महामार्ग ३ (ए.बी. रोड) वर वसलेले, मोठी विजासणी माता मंदिर हे एक अत्यंत प्राचीन आणि दिव्य शक्तीपीठ आहे. हे परिसरातील लाखो कुटुंबांचे कुलदैवत आहे, जिथे दररोज हजारो प्रवासी आणि स्थानिक भक्तांना मातेचा आशीर्वाद मिळतो. येथील नैसर्गिक सौंदर्य आणि शांत वातावरण मनाला प्रसन्न करते.",
    bannerImage: "https://images.unsplash.com/photo-1545231027-63b3f16260cd?q=80&w=1600&auto=format&fit=crop",
    address: "राष्ट्रीय महामार्ग ३ (ए.बी. रोड), मडसिंग्या, सेंधवा, मध्य प्रदेश ४५१६६६",
    plusCode: "H382+979 मडसिंग्या, सेंधवा, मध्य प्रदेश",
    phone: "091250 75813",
    elevation: "सातपुडा घाट आणि दऱ्या",
    ratingScore: 4.6,
    ratingCount: 1841,
    subTemples: ["श्री बटुक भैरव मंदिर", "वीर हनुमान मंदिर", "मां बिजासन मूळ गर्भगृह"],
    googleMapsUrl: "https://maps.google.com/?q=Badi+Bijasan+Mata+Mandir+Sendhwa",
    lakeViewOrNearbyUrl: "https://maps.google.com/?q=Shri+Batuk+Bhairav+Mandir+Sendhwa",
    lakeViewOrNearbyLabel: "बटुक भैरव मंदिर मार्ग",
    deitiesImage: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop",
    shikharaImage: "https://images.unsplash.com/photo-1609137144814-6101c463ef18?q=80&w=1200&auto=format&fit=crop",
    tips: [
      "प्रवासी विश्रांतीसाठी ट्रस्टच्या भक्त निवासात कमी दरात (₹४०० - ₹८००) सुरक्षित खोल्या आणि हॉल बुक करू शकतात.",
      "मुख्य प्रवेशद्वारावर ज्येष्ठ नागरिकांसाठी व्हीलचेअर उपलब्ध आहे; चौकशी कार्यालयात संपर्क साधा.",
      "मुख्य मंदिर परिसरातच असलेल्या अत्यंत जाग्रत 'श्री बटुक भैरव मंदिरा'चे दर्शन घ्यायला विसरू नका."
    ],
    highlights: [
      {
        title: "मंदिराची वेळ",
        description: "दररोज सकाळी ६:०० ते रात्री ९:०० पर्यंत. सकाळी आरती: ६:३० वाजता | संध्या महाआरती: ७:३० वाजता.",
        iconName: "clock"
      },
      {
        title: "विशेष उत्सव व जत्रा",
        description: "बुधवार, रविवार आणि दसऱ्याच्या दिवशी येथे भव्य जत्रा आणि महाप्रसादाचे आयोजन केले जाते.",
        iconName: "calendar"
      },
      {
        title: "भक्त निवास आणि भोजन",
        description: "स्वच्छ भक्त निवास, खोल्या, हॉल आणि वाजवी दरात सात्त्विक भोजनाची उत्तम सोय उपलब्ध आहे.",
        iconName: "home"
      },
      {
        title: "दिव्यांग सुलभता",
        description: "ज्येष्ठ नागरिक आणि दिव्यांगांसाठी रॅम्प व व्हीलचेअरची मोफत सोय मुख्य गेटवर उपलब्ध आहे.",
        iconName: "shield"
      }
    ],
    busyTimes: [
      { hour: "6:00 AM", busyLevel: 25, text: "शांत आणि पावन सकाळ (महाआरती)" },
      { hour: "9:00 AM", busyLevel: 40, text: "मध्यम गर्दी (महामार्ग प्रवासी)" },
      { hour: "12:00 PM", busyLevel: 55, text: "मध्यान्ह भोग आणि दर्शन" },
      { hour: "3:00 PM", busyLevel: 35, text: "शांत दुपार" },
      { hour: "6:00 PM", busyLevel: 80, text: "संध्या आरती (भक्तांची मोठी गर्दी)" },
      { hour: "9:00 PM", busyLevel: 45, text: "शयन आरती आणि मंदिर विश्राम" }
    ],
    reviews: [
      {
        author: "प्रीतम पाटील (Pritam Patil)",
        isLocalGuide: true,
        reviewsCount: 154,
        photosCount: 2409,
        rating: 5,
        timeAgo: "२ महिन्यांपूर्वी",
        text: "साक्षात माँ दुर्गेचे रूप मोठी विजासणी मातेचा विजय असो! आमचे कुलदैवत असल्यामुळे आम्ही नियमितपणे येथे येतो. ट्रस्टची व्यवस्था आणि मंदिरातील स्वच्छता अत्यंत वाखाणण्याजोगी आहे. सकारात्मक ऊर्जा!"
      },
      {
        author: "राहुल वानखेडे (Rahul Vankhede)",
        isLocalGuide: true,
        reviewsCount: 29,
        photosCount: 9,
        rating: 5,
        timeAgo: "५ महिन्यांपूर्वी",
        text: "अत्यंत पवित्र मंदिर, कुटुंबासोबत वेळ घालवण्यासाठी उत्तम जागा. भक्तांच्या निवासासाठी ₹४००-₹८०० मध्ये सुरक्षित खोल्या उपलब्ध आहेत. हायवे प्रवाशांसाठी खूप सोयीचे."
      },
      {
        author: "सचिन करण (Sachin Karan)",
        isLocalGuide: true,
        reviewsCount: 70,
        photosCount: 154,
        rating: 5,
        timeAgo: "२ महिन्यांपूर्वी",
        text: "🙏 जय मोठी बिजासनी माता की 🙏 हे एक अत्यंत दिव्य स्थान आहे. येथे आल्यावर मनाला परम शांती आणि सकारात्मक ऊर्जा मिळते. मातेच्या दर्शनाने मन प्रसन्न होते."
      },
      {
        author: "विजय राठोड (Vijay Rathore)",
        isLocalGuide: false,
        rating: 4,
        timeAgo: "१ महिन्यांपूर्वी",
        text: "सेंधवा घाट आणि सातपुडा डोंगररांगांच्या कुशीत वसलेले हे सुंदर धाम पार्किंग, उत्तम जेवण आणि भक्त निवासाची सोय असलेले आहे."
      },
      {
        author: "स्नेहल शाह (Snehal Shah)",
        isLocalGuide: true,
        reviewsCount: 42,
        rating: 5,
        timeAgo: "३ महिन्यांपूर्वी",
        text: "हायवेवरून प्रवास करताना थांबण्याचे सर्वात उत्तम आध्यात्मिक ठिकाण. सातपुडा डोंगररांगांमध्ये वसलेल्या मातेच्या या पावन धामात अलौकिक शक्ती जाणवते."
      }
    ]
  },
  english: {
    id: "sendhwa",
    name: "Badi Bijasan Mata Mandir",
    hindiName: "Jai Maa Badi Bijasani Dham Sendhwa",
    slogan: "Holiest Satpuda Kuldaivat Devbhumi",
    description: "Nestled majestically on NH 3 amid the breathtaking Satpuda Hills of MP/Maharashtra border, Badi Bijasani Mata Mandir is a legendary holy shrine and highly revered Kuldaivat (clan deity). Offering deep spiritual vibes, it serves thousands of travelers and local devotees daily.",
    bannerImage: "https://images.unsplash.com/photo-1545231027-63b3f16260cd?q=80&w=1600&auto=format&fit=crop",
    address: "National Highway 3 (AB Road), Madsingya, Sendhwa, Madhya Pradesh 451666",
    plusCode: "H382+979 Madsingya, MP",
    phone: "091250 75813",
    elevation: "Satpuda Ghats Valley Passes",
    ratingScore: 4.6,
    ratingCount: 1841,
    subTemples: ["Shri Batuk Bhairav Mandir", "Hanuman Mandir", "Maa Bijasan Mul Mandir"],
    googleMapsUrl: "https://maps.google.com/?q=Badi+Bijasan+Mata+Mandir+Sendhwa",
    lakeViewOrNearbyUrl: "https://maps.google.com/?q=Shri+Batuk+Bhairav+Mandir+Sendhwa",
    lakeViewOrNearbyLabel: "Batuk Bhairav Shrine Route",
    deitiesImage: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop",
    shikharaImage: "https://images.unsplash.com/photo-1609137144814-6101c463ef18?q=80&w=1200&auto=format&fit=crop",
    tips: [
      "Excellent, safe rooms and community halls are available inside the complex at nominal costs (₹400 - ₹800).",
      "Wheelchair access is available for senior citizens at the gate; inquire at the trust office.",
      "Be sure to pay respects at the powerful Shri Batuk Bhairav Mandir in the same campus."
    ],
    highlights: [
      {
        title: "Temple Timings",
        description: "Open: 6:00 AM — 9:00 PM Daily. Morning Aarti: 6:30 AM | Evening Aarti: 7:30 PM.",
        iconName: "clock"
      },
      {
        title: "Popular Days & Festivals",
        description: "Wednesdays, Sundays, and Dussehra are extremely popular. A massive annual mela (fair) is held during Dussehra.",
        iconName: "calendar"
      },
      {
        title: "Facilities & Stay",
        description: "Clean accommodation options, rooms, halls, and dining facilities exist at extremely pocket-friendly rates.",
        iconName: "home"
      },
      {
        title: "Accessibility",
        description: "Wheelchair assistance and ramp structures are available for seniors. Easily accessible directly off NH 3.",
        iconName: "shield"
      }
    ],
    busyTimes: [
      { hour: "6:00 AM", busyLevel: 25, text: "Peaceful morning (Maha Aarti)" },
      { hour: "9:00 AM", busyLevel: 40, text: "Moderate transit travelers" },
      { hour: "12:00 PM", busyLevel: 55, text: "Mid-day offering" },
      { hour: "3:00 PM", busyLevel: 35, text: "Quiet afternoon" },
      { hour: "6:00 PM", busyLevel: 80, text: "Vibrant sunset crowd" },
      { hour: "9:00 PM", busyLevel: 45, text: "Night closure (Mellow atmosphere)" }
    ],
    reviews: [
      {
        author: "Pritam Patil",
        isLocalGuide: true,
        reviewsCount: 154,
        photosCount: 2409,
        rating: 5,
        timeAgo: "2 months ago",
        text: "Hail Maa Badi Bijasani! She is our family deity (Kuldaivat). We visit this place regularly and have seen a lot of improvements. Highly spiritual, clean, and positive vibes!"
      },
      {
        author: "Rahul Vankhede",
        isLocalGuide: true,
        reviewsCount: 29,
        photosCount: 9,
        rating: 5,
        timeAgo: "5 months ago",
        text: "Holiest temple, best place to spend the day. Rooms, halls are available at nominal cost of 400-800 Rs. Very convenient for families and transit highway travelers."
      },
      {
        author: "Sachin Karan",
        isLocalGuide: true,
        reviewsCount: 70,
        photosCount: 154,
        rating: 5,
        timeAgo: "2 months ago",
        text: "🙏 Jai Badi Bijasani Mata Dham 🙏 A deeply sacred and spiritual place. The moment you step into the temple complex, you feel immense peace and positivity."
      },
      {
        author: "Vijay Rathore",
        isLocalGuide: false,
        rating: 4,
        timeAgo: "1 month ago",
        text: "This place contains parking, food, and also a clean place to live. It is situated inside the lovely Satpuda hills, making the route scenic."
      },
      {
        author: "Snehal Shah",
        isLocalGuide: true,
        reviewsCount: 42,
        rating: 5,
        timeAgo: "3 months ago",
        text: "Such a beautiful, holy place with a peaceful atmosphere. Perfect stopover when traveling on NH 3. Extremely blessed energy."
      }
    ]
  }
};

export const UI_LABELS: Record<Language, Record<string, string>> = {
  hindi: {
    navDarshan: "वर्चुअल दर्शन",
    navHistory: "इतिहास एवं महत्व",
    navReviews: "प्रार्थना दीवार",
    navGuide: "यात्री गाइड",
    lightDiya: "दीपक जलाएं",
    diyaLitCount: "अर्पित दीप",
    diyaCountText: "भक्तों द्वारा जलाए गए दीप",
    selectNavdurgaForm: "दुर्गा माता के 9 स्वरूप (नवदुर्गा)",
    navdurgaSubtitle: "सेंधवा बड़ी बिजासन माता धाम में नवदुर्गा स्वरूप विराजमान हैं। आशीर्वाद प्राप्त करने के लिए स्वरूप का चयन करें:",
    divineMantra: "दिव्य मंत्र",
    significance: "धार्मिक महत्व",
    ringBell: "घंटी बजाएं",
    pujathali: "पूजा थाली",
    offerFlowers: "पुष्प अर्पित करें",
    offerSweets: "प्रसाद चढ़ाएं",
    offerDiya: "दीप जलाएं",
    bellRingingTitle: "घंटी बजाएं",
    gateLions: "सिंह द्वार",
    writePrayerWall: "प्रार्थना दीवार पर लिखें",
    prayerWallDesc: "अपना वर्चुअल दर्शन का अनुभव साझा करें, आभार व्यक्त करें या माँ बिजासन के चरणों में अपनी मनोकामना / प्रार्थना अर्पित करें।",
    devoteeName: "भक्त का नाम",
    starRating: "श्रद्धा भाव (रेटिंग)",
    yourPrayer: "आपकी प्रार्थना / अनुभव",
    submitPrayer: "प्रार्थना दीवार पर अर्पित करें",
    ratingBasedOn: "गूगल मैप्स रिव्यू के आधार पर",
    reviewsTitle: "भक्तों के अनुभव एवं श्रद्धा",
    reviewsSubtitle: "सेंधवा बड़ी बिजासन धाम के दर्शन कर अलौकिक शांति पाने वाले भक्तों के दिव्य संस्मरण पढ़ें।",
    visitorGuideTitle: "यात्री दिशानिर्देश एवं यात्रा गाइड",
    visitorGuideSubtitle: "बड़ी बिजासन धाम सेंधवा की सुखद और सुगम तीर्थयात्रा के लिए आवश्यक जानकारी।",
    sacredAddress: "पावन धाम का पता",
    viewOnMaps: "गूगल मैप्स पर देखें",
    batukBhairavShrine: "बटुक भैरव मंदिर मार्ग",
    popularHours: "साप्ताहिक लोकप्रिय समय",
    busyTimesDesc: "विभिन्न प्रहरों में भक्तों की लाइव उपस्थिति और चहल-पहल का सूचकांक।",
    importantTips: "महत्वपूर्ण तीर्थयात्री टिप्स:",
    footerDesc: "सेंधवा के ऐतिहासिक बड़ी बिजासन धाम के भक्तों की सेवा में समर्पित एक डिजिटल श्रद्धा भेंट।",
    poweredBy: "परम श्रद्धा व भक्ति के साथ",
    fromMP: "मध्य प्रदेश से",
    languageMode: "भाषा",
    ambientDrone: "भक्ति संगीत / तानपुरा",
    tanpuraActive: "दिव्य तानपुरा सक्रिय",
    tanpuraDesc: "निरंतर चलने वाली मनमोहक तानपुरा ध्वनि",
    playDrone: "तानपुरा ध्वनि शुरू करें",
    droneDesc: "ध्यान एवं मन की शांति के लिए",
    successReview: "शुभकामनाएं! आपकी प्रार्थना सेंधवा बड़ी बिजासन धाम की प्रार्थना दीवार पर अंकित कर दी गई है।",
    diyaSuccessNotification: "आपने सेंधवा बड़ी बिजासन माता के चरणों में दीप प्रज्वलित किया है। माँ आपको सुख, समृद्धि और आरोग्य प्रदान करें!",
    offeredSuccessNotification: "आपने सफलतापूर्वक माँ को अर्पित किया। माँ बिजासन का दिव्य आशीर्वाद आपके साथ सदा बना रहे!",
    and: "और",
    formLabel: "स्वरूप"
  },
  marathi: {
    navDarshan: "वर्च्युअल दर्शन",
    navHistory: "इतिहास आणि महत्त्व",
    navReviews: "प्रार्थना भिंत",
    navGuide: "यात्री मार्गदर्शक",
    lightDiya: "दिवा लावा",
    diyaLitCount: "अर्पण केलेले दिवे",
    diyaCountText: "भक्तांनी लावलेले दिवे",
    selectNavdurgaForm: "दुर्गा मातेचे ९ स्वरूप (नवदुर्गा)",
    navdurgaSubtitle: "सेंधवा मोठी बिजासन माता धाममध्ये नवदुर्गा स्वरूप विराजमान आहेत. आशीर्वाद मिळवण्यासाठी स्वरूप निवडा:",
    divineMantra: "दिव्य मंत्र",
    significance: "धार्मिक महत्त्व",
    ringBell: "घंटा वाजवा",
    pujathali: "पूजा थाळी",
    offerFlowers: "पुष्प अर्पण करा",
    offerSweets: "प्रसाद चढवा",
    offerDiya: "दिवा लावा",
    bellRingingTitle: "घंटा वाजवा",
    gateLions: "सिंह द्वार",
    writePrayerWall: "प्रार्थना भिंतीवर लिहा",
    prayerWallDesc: "तुमचा वर्च्युअल दर्शनाचा अनुभव सामायिक करा, आभार माना किंवा मातेच्या चरणी आपली मनोकामना / प्रार्थना अर्पण करा.",
    devoteeName: "भक्ताचे नाव",
    starRating: "श्रद्धा भाव (रेटिंग)",
    yourPrayer: "तुमची प्रार्थना / अनुभव",
    submitPrayer: "प्रार्थना भिंतीवर अर्पण करा",
    ratingBasedOn: "गूगल मॅप्स रिव्ह्यूच्या आधारे",
    reviewsTitle: "भक्तांचे अनुभव आणि श्रद्धा",
    reviewsSubtitle: "मोठ्या बिजासन धामाचे दर्शन घेऊन अलौकिक शांतता लाभलेल्या भक्तांचे दिव्य संस्मरण वाचा.",
    visitorGuideTitle: "यात्री मार्गदर्शक आणि प्रवासाची माहिती",
    visitorGuideSubtitle: "मोठी बिजासन धाम सेंधवाच्या सुखकर आणि सुलभ यात्रेसाठी आवश्यक माहिती.",
    sacredAddress: "पावन धामाचा पत्ता",
    viewOnMaps: "गूगल मॅप्सवर पहा",
    batukBhairavShrine: "बटुक भैरव मंदिर मार्ग",
    popularHours: "साप्ताहिक लोकप्रिय वेळ",
    busyTimesDesc: "विविध प्रहरांमध्ये भक्तांच्या उपस्थितीचा आणि गर्दीचा दर्शक इंडेक्स.",
    importantTips: "महत्त्वाचे यात्रिक टिप्स:",
    footerDesc: "सेंधवाच्या ऐतिहासिक मोठ्या बिजासन धामाच्या भक्तांच्या सेवेसाठी समर्पित एक डिजिटल श्रद्धा भेट.",
    poweredBy: "परम श्रद्धा आणि भक्तीसह",
    fromMP: "मध्य प्रदेशातून",
    languageMode: "भाषा",
    ambientDrone: "भक्ती संगीत / तानपुरा",
    tanpuraActive: "दिव्य तानपुरा सक्रिय",
    tanpuraDesc: "सतत चालणारा मनमोहक तानपुरा ध्वनी",
    playDrone: "तानपुरा ध्वनी सुरू करा",
    droneDesc: "ध्यान आणि मनाच्या शांततेसाठी",
    successReview: "शुभकामना! तुमची प्रार्थना मोठ्या बिजासन धामाच्या प्रार्थना भिंतीवर नोंदवली गेली आहे.",
    diyaSuccessNotification: "तुम्ही मोठ्या बिजासन मातेच्या चरणी दिवा लावला आहे. माता तुम्हाला सुख, समृद्धी आणि आरोग्य प्रदान करो!",
    offeredSuccessNotification: "तुम्ही मातेला यशस्वीपणे अर्पण केले. बिजासन मातेचा दिव्य आशीर्वाद तुमच्या पाठीशी सदैव राहो!",
    and: "आणि",
    formLabel: "स्वरूप"
  },
  english: {
    navDarshan: "Virtual Darshan",
    navHistory: "History & Legacy",
    navReviews: "Prayer Wall",
    navGuide: "Visitor Guide",
    lightDiya: "Light Diya",
    diyaLitCount: "Sacred Diyas Lit",
    diyaCountText: "Diyas lit by devotees worldwide",
    selectNavdurgaForm: "9 Forms of Durga (Navdurga)",
    navdurgaSubtitle: "Badi Bijasan Dham is celebrated for housing 9 magnificent forms of Devi Durga. Select a form to receive her unique blessing:",
    divineMantra: "Divine Mantra",
    significance: "Divine Significance",
    ringBell: "Ring Bell",
    pujathali: "Puja Thali",
    offerFlowers: "Offer Flowers",
    offerSweets: "Offer Sweets",
    offerDiya: "Light Diya",
    bellRingingTitle: "Ring Bell",
    gateLions: "Simha Dwar",
    writePrayerWall: "Write on Prayer Wall",
    prayerWallDesc: "Share your virtual darshan experience, submit a gratitude review, or offer a simple prayer to the temple community.",
    devoteeName: "Devotee Name",
    starRating: "Devotional Rating",
    yourPrayer: "Your Prayer / Experience",
    submitPrayer: "Offer to Prayer Wall",
    ratingBasedOn: "Based on Google Maps reviews",
    reviewsTitle: "Testimonials & Spiritual Experiences",
    reviewsSubtitle: "Read the true stories of visitors who scaled the heights of Badi Bijasan Dham Sendhwa, finding peace and divine grace.",
    visitorGuideTitle: "Visitor Guidelines & Travel Info",
    visitorGuideSubtitle: "Everything you need to know to ensure a blissful, comfortable pilgrimage to the sacred Badi Bijasan Dham.",
    sacredAddress: "Sacred Address",
    viewOnMaps: "View on Google Maps",
    batukBhairavShrine: "Batuk Bhairav Shrine Route",
    popularHours: "Popular Weekly Hours",
    busyTimesDesc: "Compiled directly from active visitor density indices (Live busy schedules).",
    importantTips: "Important Pilgrim Tips:",
    footerDesc: "A digital tribute developed to serve the devotees of Badi Bijasani Mata Dham, Sendhwa.",
    poweredBy: "Powered by devotion",
    fromMP: "from Madhya Pradesh",
    languageMode: "Language",
    ambientDrone: "Devotional Drone / Tanpura",
    tanpuraActive: "Ambient Tanpura Active",
    tanpuraDesc: "Continuous peaceful drone",
    playDrone: "Play Ambient Drone",
    droneDesc: "Mellow Tanpura sound for meditation",
    successReview: "Blessings! Your prayer review has been recorded on the Badi Bijasan Dham prayer wall.",
    diyaSuccessNotification: "You have lit a sacred Diya at Badi Bijasan Dham. May Ma Bijasani bless you with eternal light, peace and wisdom!",
    offeredSuccessNotification: "Offered successfully to the Goddess. Receive her divine blessings!",
    and: "and",
    formLabel: "Form"
  }
};

export const HERITAGE_TRANSLATIONS = {
  hindi: {
    sectionHeader: "पवित्र इतिहास",
    mainTitle: "बड़ी बिजासन धाम सेंधवा का गौरवशाली इतिहास",
    box1Title: "सतपुड़ा घाटी की रक्षक कुलदेवी",
    box1Text1: "मध्यप्रदेश और महाराष्ट्र की सीमा पर स्थित 'बड़ी बिजासनी माता धाम सेंधवा' एक अत्यंत प्राचीन और जागृत शक्तिपीठ है। यह प्राकृतिक पहाड़ी दर्रे (सेंधवा घाट) की रक्षक देवी मानी जाती हैं। सदियों से राजपूत, मराठा और स्थानीय जनजातीय परिवारों की परम आराध्य कुलदेवी (कुलदैवत) के रूप में माँ बिजासन की पूजा की जाती है।",
    box1Text2: "ऐतिहासिक सेंधवा किले के निकट होने के कारण इस स्थल का अत्यधिक सामरिक और आध्यात्मिक महत्व रहा है। आज मंदिर ट्रस्ट और श्रद्धालुओं के सहयोग से यहाँ एक भव्य सेवा केंद्र विकसित किया गया है, जहाँ लंबी दूरी तय करने वाले हाईवे यात्रियों को शुद्ध पेयजल, निःशुल्क भोजन (महाप्रसाद) और आध्यात्मिक ऊर्जा की प्राप्ति होती है।",
    eraBadge: "काल: अत्यंत प्राचीन कुलदेवी",
    routeBadge: "मुख्य मार्ग: राष्ट्रीय राजमार्ग 3",
    deityBadge: "मुख्य आराध्य: माँ बिजासन",
    box2Title: "सतपुड़ा की हरी-भरी वादियां",
    box2Text: "सतपुड़ा पर्वत श्रृंखला की ऊंची चोटियों और घने जंगलों के बीच बसा यह पावन धाम प्राकृतिक सौंदर्य से सराबोर है। यहाँ चलने वाली शीतल और शुद्ध हवाएं भक्तों को थकावट से मुक्त कर एक दिव्य शांति का अनुभव कराती हैं।",
    box2Footer: "पर्वत श्रेणी: सतपुड़ा पर्वतमाला",
    box3Title: "सुगम भक्त निवास एवं विश्राम गृह",
    box3Text: "यात्रियों की सुविधा के लिए श्री बिजासनी माता मंदिर ट्रस्ट द्वारा सर्वसुविधायुक्त धर्मशाला का संचालन किया जाता है। यहाँ हाईवे पर चलने वाले लंबी दूरी के यात्री मात्र ₹400 से ₹800 के न्यूनतम शुल्क में साफ-सुथरे कमरे या हॉल बुक कर आराम कर सकते हैं।",
    box3Footer: "शुल्क: मात्र ₹400 - ₹800 / रात्रि",
    bottomTitle: "दशहरा पर्व एवं ऐतिहासिक मेला",
    bottomText: "नवरात्रि और विशेष रूप से विजयादशमी (दशहरा) के अवसर पर यहाँ विशाल ऐतिहासिक मेले का आयोजन किया जाता है। इस दौरान पूरा सतपुड़ा घाट रोशनी से जगमगा उठता है। श्रद्धालुओं द्वारा पदयात्रियों के लिए भंडारे लगाए जाते हैं, और रातभर पारंपरिक भजन व सांस्कृतिक कार्यक्रम आयोजित होते हैं।",
    stat1Number: "दशहरा मेला",
    stat1Label: "ऐतिहासिक पर्व",
    stat2Number: "24 घंटे",
    stat2Label: "दर्शन हेतु खुला",
    stat3Number: "हजारों श्रद्धालु",
    stat3Label: "प्रतिदिन आगमन"
  },
  marathi: {
    sectionHeader: "पवित्र इतिहास",
    mainTitle: "मोठ्या बिजासन धाम सेंधवाचा गौरवशाली इतिहास",
    box1Title: "सातपुडा खोऱ्याची रक्षक कुलदेवी",
    box1Text1: "मध्य प्रदेश आणि महाराष्ट्र सीमेवर वसलेले 'मोठी विजासणी माता धाम सेंधवा' हे अत्यंत प्राचीन आणि जागृत शक्तीपीठ आहे. हे नैसर्गिक डोंगराळ खिंडीचे (सेंधवा घाट) रक्षक दैवत मानले जाते. शतकांपासून राजपूत, मराठा आणि स्थानिक आदिवासी कुटुंबांची परम आराध्य कुलदेवी (कुलदैवत) म्हणून बिजासन मातेची पूजा केली जाते.",
    box1Text2: "ऐतिहासिक सेंधवा किल्ल्याजवळ असल्यामुळे या ठिकाणाला ऐतिहासिक आणि आध्यात्मिक महत्त्व लाभले आहे. आज मंदिर ट्रस्ट आणि भक्तांच्या सहकार्याने येथे भव्य सेवा केंद्र विकसित केले आहे, जिथे हायवे प्रवाशांना शुद्ध पाणी, मोफत अन्न (महाप्रसाद) आणि आध्यात्मिक शांती मिळते.",
    eraBadge: "काळ: अत्यंत प्राचीन कुलदेवी",
    routeBadge: "मुख्य मार्ग: राष्ट्रीय महामार्ग ३",
    deityBadge: "मुख्य दैवत: बिजासन माता",
    box2Title: "सातपुड्याची घनदाट जंगले",
    box2Text: "सातपुडा पर्वत रांगांच्या कुशीत वसलेले हे पावन धाम नैसर्गिक सौंदर्याने नटलेले आहे. येथील थंडगार आणि शुद्ध हवा भक्तांना प्रवासाच्या थकव्यापासून मुक्त करून प्रसन्नता प्रदान करते.",
    box2Footer: "पर्वत श्रेणी: सापुडा पर्वतमाला",
    box3Title: "सुगम भक्त निवास आणि विश्राम गृह",
    box3Text: "यात्रेकरूंच्या सुविधेसाठी श्री बिजासनी माता मंदिर ट्रस्टतर्फे सुसज्ज धर्मशाळेचे संचलन केले जाते. लांब पल्ल्याचे हायवे प्रवासी फक्त ₹४०० ते ₹८०० च्या किमान शुल्कात स्वच्छ खोल्या किंवा हॉल बुक करू शकतात.",
    box3Footer: "शुल्क: फक्त ₹४०० - ₹८०० / रात्री",
    bottomTitle: "दसऱ्याचा सण आणि ऐतिहासिक जत्रा",
    bottomText: "नवरात्री आणि विशेषतः विजयादशमी (दसरा) निमित्त येथे भव्य ऐतिहासिक जत्रेचे आयोजन केले जाते. यादरम्यान संपूर्ण सेंधवा घाट दिव्यांच्या रोषणाईने उजळून निघतो. भक्तांसाठी जागोजागी महाप्रसादाचे वाटप केले जाते आणि रात्रभर भजन व सांस्कृतिक कार्यक्रम चालतात.",
    stat1Number: "दसरा जत्रा",
    stat1Label: "ऐतिहासिक सण",
    stat2Number: "२४ तास",
    stat2Label: "दर्शनासाठी खुले",
    stat3Number: "हजारो भाविक",
    stat3Label: "दररोज आगमन"
  },
  english: {
    sectionHeader: "Sacred History",
    mainTitle: "The Glorious Legacy of Badi Bijasan Dham Sendhwa",
    box1Title: "Guardian of the Satpuda Frontier",
    box1Text1: "Badi Bijasani Mata Dham Sendhwa represents a deeply sacred spiritual sanctuary historically standing as the protector of the natural mountain pass between Madhya Pradesh and Maharashtra. Revered as the supreme Kuldaivat (clan deity) by thousands of Rajput, Maratha, and tribal families in Central India.",
    box1Text2: "Situated strategically near the ancient Sendhwa Fort area, the shrine holds great historical and spiritual importance. Over generations, the temple trust has transformed it into a vast center of divine care, where weary highway travelers find direct relief, pure water, free meals, and serene spiritual vibrations.",
    eraBadge: "Aura: Ancient Kuldaivat",
    routeBadge: "Strategic Passage: NH 3 (AB Road)",
    deityBadge: "Main Deity: Bijasan Mata",
    box2Title: "Satpuda Valleys",
    box2Text: "Nestled in the lush valleys and peaks of the Satpuda Mountain Range, the temple enjoys an awe-inspiring mountain backdrop. Devotees are met with breezy high winds, scenic hill routes, and dense green forests that create an atmospheric nature escape.",
    box2Footer: "Range: Satpuda Ghats",
    box3Title: "Nominal Devotee Lodging",
    box3Text: "Unlike city shrines, this sacred complex features excellent overnight facilities managed by the Shri Bijasani Mata Trust. Devotees and cross-state travelers can rent neat, safe rooms or community halls at highly nominal rates (₹400 - ₹800), offering unmatched comfort on long journeys.",
    box3Footer: "Rates: ₹400 — ₹800 / night",
    bottomTitle: "The Auspicious Dussehra Mela",
    bottomText: "During Dussehra and Navratri, Badi Bijasan Dham Sendhwa hosts a massive annual mela (fair). The mountain highways are brightly illuminated, and hundreds of families set up community kitchens to feed walking pilgrims. Devotional folk acts and traditional bhajans are performed all night.",
    stat1Number: "Dussehra",
    stat1Label: "Grand Mountain Mela",
    stat2Number: "24 Hours",
    stat2Label: "Darshan Open",
    stat3Number: "Thousands+",
    stat3Label: "Devotees Welcomed"
  }
};



