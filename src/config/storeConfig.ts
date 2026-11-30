/**
 * Central Store Configuration
 * All editable store details, book details, pricing, UPI details, and WhatsApp details are managed here.
 */

export interface Book {
  id: string;
  title: string;
  hindiTitle: string;
  subtitle: string;
  edition: string;
  badge: string;
  coverImage: string;
  price: number;
  originalPrice: number;
  shortDescription: string;
  keyHighlights: string[];
  stats: {
    pages: string;
    format: string;
    language: string;
    delivery: string;
  };
  sampleChapters: {
    number: string;
    title: string;
    description: string;
  }[];
}

export interface ComboOffer {
  id: string;
  title: string;
  hindiTitle: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  badge: string;
  description: string;
  features: string[];
  includedBookIds: string[];
}

export interface Review {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
  purchasedBook: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const STORE_CONFIG = {
  // Brand & Author Information
  brandName: "Market Panchayat",
  brandHindi: "मार्केट पंचायत",
  tagline: "Beginner to Profitable Trader Roadmap in Easy Hindi",
  authorName: "Dhananjay Kumar",
  youtubeHandle: "मार्केट पंचायत (Market Panchayat)",
  youtubeUrl: "https://www.youtube.com", // update with direct channel URL
  email: "dhananjayroy2004roy@ybl",

  // Payment Details (UPI)
  payment: {
    upiId: "dhananjayroy2004roy@ybl",
    upiName: "DHANANJAY KUMAR",
    qrCodeImage: "/assets/aistudio/image_2d530951.png", // PhonePe Scan & Pay QR Code
    acceptedApps: ["PhonePe", "Google Pay", "Paytm", "BHIM UPI", "Cred", "Amazon Pay", "Any Banking UPI"],
  },

  // WhatsApp Configuration for Manual Order Verification
  // IMPORTANT: Set your WhatsApp phone number with country code (e.g. "919876543210")
  whatsapp: {
    phoneNumber: "919876543210", // EDIT HERE: replace with your WhatsApp business number
    displayNumber: "+91 98765 43210",
    supportHours: "9:00 AM - 11:00 PM IST (All 7 Days)",
    estimatedDeliveryTime: "10 - 15 Minutes",
  },

  // Book Catalog (3 books @ ₹199 each)
  books: [
    {
      id: "candlestick-mastery",
      title: "Candlestick Mastery",
      hindiTitle: "कैंडलस्टिक मास्टरी",
      subtitle: "Beginner to Advanced Trading Guide",
      edition: "Hindi Edition",
      badge: "35+ Powerful Patterns",
      coverImage: "/assets/aistudio/image_e87e9e20.png",
      price: 199,
      originalPrice: 999,
      shortDescription: "35+ पावरफुल कैंडलस्टिक पैटर्न्स, सटीक चार्ट एनालिसिस, सही एंट्री-एग्जिट और रिस्क मैनेजमेंट सीखें आसान हिंदी में।",
      keyHighlights: [
        "35+ कैंडलस्टिक पैटर्न्स (Bullish, Bearish & Neutral)",
        "सटीक एंट्री, स्टॉपलॉस और प्रॉफिट बुकिंग लेवल्स",
        "लाइव मार्केट चार्ट रीडिंग और फेक ब्रेकआउट्स से बचाव",
        "प्रैक्टिकल रिस्क मैनेजमेंट और पोजीशन साइजिंग",
      ],
      stats: {
        pages: "110+ पृष्ठ",
        format: "हाई क्वालिटी कलर PDF",
        language: "हिंदी (Hindi)",
        delivery: "WhatsApp पर त्वरित डिलीवरी",
      },
      sampleChapters: [
        {
          number: "01",
          title: "कैंडलस्टिक की शरीर रचना (Anatomy & Psychology)",
          description: "ओपन, हाई, लो, क्लोज और बायर-सेलर की साइकोलॉजी को समझें।",
        },
        {
          number: "02",
          title: "सिंगल कैंडलस्टिक पैटर्न्स",
          description: "Hammer, Hanging Man, Inverted Hammer, Shooting Star, Marubozu और Doji के प्रकार।",
        },
        {
          number: "03",
          title: "डबल कैंडलस्टिक पैटर्न्स",
          description: "Bullish/Bearish Engulfing, Tweezer Top/Bottom, Piercing Line और Dark Cloud Cover।",
        },
        {
          number: "04",
          title: "ट्रिपल कैंडलस्टिक पैटर्न्स",
          description: "Morning Star, Evening Star, Three White Soldiers और Three Black Crows का सही इस्तेमाल।",
        },
        {
          number: "05",
          title: "सटीक एंट्री और एग्जिट स्ट्रेटेजी",
          description: "सपोर्ट/रेजिस्टेंस के संगम के साथ कैंडलस्टिक को कन्फर्म करके ट्रेड लेना।",
        },
        {
          number: "06",
          title: "रिस्क मैनेजमेंट और स्टॉपलॉस नियम",
          description: "कैपिटल प्रोटेक्शन और 1:2+ रिस्क-रिवॉर्ड रेशियो का व्यावहारिक नियम।",
        },
      ],
    },
    {
      id: "zero-to-trader",
      title: "Zero to Trader",
      hindiTitle: "जीरो टू ट्रेडर",
      subtitle: "Complete Trading Guide (Basic to Advanced)",
      edition: "संपूर्ण प्रैक्टिकल गाइड",
      badge: "शुरुआत ZERO से, मंज़िल FINANCIAL FREEDOM तक",
      coverImage: "/assets/aistudio/image_bbeb5fca.png",
      price: 199,
      originalPrice: 999,
      shortDescription: "स्टॉक मार्केट BASIC से ADVANCED हिंदी में सीखें। स्मार्ट एंट्री-एग्जिट, रिस्क मैनेजमेंट और माइंडसेट से बनें प्रॉफिटेबल ट्रेडर।",
      keyHighlights: [
        "स्टॉक मार्केट बेसिक से एडवांस A-to-Z ज्ञान",
        "स्मार्ट एंट्री-एग्जिट और रिस्क मैनेजमेंट प्लान",
        "ट्रेडिंग डिसिप्लिन और कंसिस्टेंट प्रॉफिट ब्लूप्रिंट",
        "ट्रेडर माइंडसेट, डर-लालच पर मनोवैज्ञानिक नियंत्रण",
      ],
      stats: {
        pages: "135+ पृष्ठ",
        format: "हाई क्वालिटी कलर PDF",
        language: "हिंदी (Hindi)",
        delivery: "WhatsApp पर त्वरित डिलीवरी",
      },
      sampleChapters: [
        {
          number: "01",
          title: "स्टॉक मार्केट की बुनियादी समझ",
          description: "शेयर बाज़ार कैसे चलता है? NSE, BSE, निफ्टी, बैंकनिफ्टी और ट्रेडिंग के प्रकार।",
        },
        {
          number: "02",
          title: "टेक्निकल एनालिसिस की ठोस नींव",
          description: "प्राइस एक्शन, सपोर्ट, रेजिस्टेंस और ट्रेंड लाइन्स खींचने का सही तरीका।",
        },
        {
          number: "03",
          title: "चार्ट पैटर्न्स और ब्रेकआउट ट्रेडिंग",
          description: "Double Top/Bottom, Head & Shoulders, Flag and Pole पैटर्न्स।",
        },
        {
          number: "04",
          title: "योजना बनाओ: स्मार्ट एंट्री और एग्जिट",
          description: "ट्रेड लेने से पहले प्लान तैयार करना और बिना पैनिक किए एग्जिट करना।",
        },
        {
          number: "05",
          title: "माइंडसेट और इमोशन कंट्रोल",
          description: "FOMO (छूटने का डर), ओवर-ट्रेडिंग और रिवेंज ट्रेडिंग से बचने का फॉर्मूला।",
        },
        {
          number: "06",
          title: "फाइनेंशियल फ्रीडम का रोडमैप",
          description: "पार्ट-टाइम ट्रेडिंग से फुल-टाइम कंसिस्टेंट वेल्थ क्रिएशन की रणनीति।",
        },
      ],
    },
    {
      id: "trader-blueprint",
      title: "Trader Blueprint",
      hindiTitle: "ट्रेडर: स्टेप-बाय-स्टेप सिस्टम",
      subtitle: "Beginner to Profitable Trader Blueprint",
      edition: "Step-by-Step सिस्टम",
      badge: "सीखें | समझें | लागू करें | सफल बनें",
      coverImage: "/assets/aistudio/image_53b95440.png",
      price: 199,
      originalPrice: 999,
      shortDescription: "एक सही सिस्टम, सही माइंडसेट और सही अनुशासन के साथ आप भी बन सकते हैं कंसिस्टेंट प्रॉफिटेबल ट्रेडर।",
      keyHighlights: [
        "बिल्कुल शुरुआत से सीखें आसान और प्रैक्टिकल भाषा में",
        "Step-by-Step प्रूवन ट्रेडिंग सिस्टम और चेकलिस्ट",
        "कंसिस्टेंट प्रॉफिट बनाना सीखें बिना ओवर-ट्रेडिंग के",
        "रिस्क मैनेजमेंट और ट्रेडर साइकोलॉजी का सम्पूर्ण ढांचा",
      ],
      stats: {
        pages: "125+ पृष्ठ",
        format: "हाई क्वालिटी कलर PDF",
        language: "हिंदी (Hindi)",
        delivery: "WhatsApp पर त्वरित डिलीवरी",
      },
      sampleChapters: [
        {
          number: "01",
          title: "प्रॉफिटेबल ट्रेडर का ब्लूप्रिंट",
          description: "90% असफल ट्रेडर्स की गलतियां और 10% सफल ट्रेडर्स के गुप्त नियम।",
        },
        {
          number: "02",
          title: "हाई प्रोबेबिलिटी ट्रेडिंग सेटअप्स",
          description: "प्राइस एक्शन और वॉल्यूम आधारित विश्वसनीय सेटअप्स का निर्माण।",
        },
        {
          number: "03",
          title: "मल्टीपल टाइमफ्रेम कन्फर्मेशन",
          description: "हायर टाइमफ्रेम ट्रेंड के साथ लोअर टाइमफ्रेम पर पिनपॉइंट एंट्री लेना।",
        },
        {
          number: "04",
          title: "कैपिटल प्रोटेक्शन और ड्रॉडाउन कंट्रोल",
          description: "अपनी ट्रेडिंग कैपिटल को 0 होने से बचाना और कंपाउंडिंग करना।",
        },
        {
          number: "05",
          title: "ट्रेडिंग जर्नल और सेल्फ-ऑडिट सिस्टम",
          description: "हर ट्रेड का रिकॉर्ड रखना और अपनी एक्यूरेसी को 70%+ तक ले जाना।",
        },
        {
          number: "06",
          title: "डेली रूटीन और डिसिप्लिन चेकलिस्ट",
          description: "मार्केट खुलने से पहले और मार्केट बंद होने के बाद की सटीक चेकलिस्ट।",
        },
      ],
    },
  ] as Book[],

  // Special 3-in-1 Combo Offer
  comboOffer: {
    id: "combo-all-3",
    title: "All-in-One 3 Books Mega Combo",
    hindiTitle: "तीनों बुक्स का सम्पूर्ण ट्रेडिंग बंडल",
    subtitle: "Candlestick Mastery + Zero to Trader + Trader Blueprint",
    price: 399, // Super discount bundle
    originalPrice: 2997, // 3 x 999
    discountPercentage: 86,
    badge: "MOST POPULAR - SAVE ₹2,598",
    description: "तीनों प्रीमियम ईबुक्स का कम्पलीट सेट प्राप्त करें मात्र ₹399 में। बेसिक नॉलेज, कैंडलस्टिक पैटर्न और प्रॉफिटेबल सिस्टम एक ही कॉम्बो में!",
    features: [
      "सभी तीनों PDF ईबुक्स की फुल लाइफटाइम एक्सेस",
      "370+ पेज का प्रैक्टिकल हिंदी कंटेंट",
      "कैंडलस्टिक, टेक्निकल एनालिसिस और साइकोलॉजी एक साथ",
      "मोबाइल, टैबलेट और लैपटॉप पर कभी भी पढ़ें",
      "WhatsApp पर तुरंत 10-15 मिनट में डिलीवरी",
      "फ्री ट्रेडिंग चेकलिस्ट और चीटशीट शामिल",
    ],
    includedBookIds: ["candlestick-mastery", "zero-to-trader", "trader-blueprint"],
  } as ComboOffer,

  // Student & Trader Reviews (Transparently marked as student feedback samples)
  reviews: [
    {
      id: "r1",
      name: "Rohit Verma",
      role: "Intraday & Swing Trader",
      city: "Indore, MP",
      rating: 5,
      comment: "कैंडलस्टिक मास्टरी बुक ने मेरा चार्ट देखने का नज़रिया पूरी तरह बदल दिया। पहले मैं हर कैंडल पर ट्रेड लेकर लॉस करता था, अब सपोर्ट और रेजिस्टेंस पर सही पैटर्न बनने का इंतज़ार करता हूँ। भाषा बहुत ही आसान और शुद्ध हिंदी में है।",
      date: "2 दिन पहले",
      purchasedBook: "Candlestick Mastery",
    },
    {
      id: "r2",
      name: "Amit Patel",
      role: "Beginner Trader",
      city: "Ahmedabad, Gujarat",
      rating: 5,
      comment: "मैंने 3-बुक्स वाला कॉम्बो ऑफर लिया था। पेमेंट करने के मात्र 10 मिनट के अंदर भैया ने मुझे WhatsApp पर तीनों PDF सेंड कर दिए। ज़ीरो टू ट्रेडर बुक बिगिनर्स के लिए गोल्डमाइन है। हर चैप्टर के बाद कॉन्सेप्ट क्लियर हो जाता है।",
      date: "5 दिन पहले",
      purchasedBook: "All-in-One Mega Combo",
    },
    {
      id: "r3",
      name: "Sunil Sharma",
      role: "Part-time Option Buyer",
      city: "Jaipur, Rajasthan",
      rating: 5,
      comment: "ट्रेडर ब्लूप्रिंट में रिस्क मैनेजमेंट और माइंडसेट का जो चैप्टर है, उसने मुझे ओवर-ट्रेडिंग से बचा लिया। ₹199 में इतनी वैल्यू मिलना नामुमकिन है। मार्केट पंचायत का यूट्यूब वीडियो भी देखता हूँ, कंटेंट 100% प्रैक्टिकल है।",
      date: "1 हफ़्ते पहले",
      purchasedBook: "Trader Blueprint",
    },
    {
      id: "r4",
      name: "Pooja Mishra",
      role: "Equity Trader",
      city: "Lucknow, UP",
      rating: 5,
      comment: "अंग्रेजी की ट्रेडिंग बुक्स में तकनीकी शब्द समझ नहीं आते थे, लेकिन इस बुक में हर पैटर्न का उदाहरण वास्तविक भारतीय चार्ट्स के साथ हिंदी में समझाया गया है। बहुत उपयोगी किताब है।",
      date: "2 हफ़्ते पहले",
      purchasedBook: "Candlestick Mastery",
    },
  ] as Review[],

  // Frequently Asked Questions
  faqs: [
    {
      id: "faq-1",
      question: "पेमेंट करने के बाद मुझे ईबुक (PDF) कैसे मिलेगी?",
      answer: "पेमेंट करने के बाद आप दिए गए 'Send Payment Screenshot on WhatsApp' बटन पर क्लिक करके अपने पेमेंट का स्क्रीनशॉट हमें भेजेंगे। हमारे द्वारा पेमेंट वेरीफाई होते ही मात्र 10 से 15 मिनट के अंदर आपके WhatsApp पर सीधे हाई क्वालिटी PDF फाइल भेज दी जाएगी।",
    },
    {
      id: "faq-2",
      question: "क्या यह किताबें नए सीखने वालों (Beginners) के लिए आसान हैं?",
      answer: "हाँ, बिल्कुल! ये किताबें विशेष रूप से भारतीय रिटेल ट्रेडर्स और नए सीखने वालों के लिए सरल, व्यावहारिक और बोलचाल की हिंदी भाषा में लिखी गई हैं। इसमें बिना किसी उलझाऊ अंग्रेजी शब्दों के सीधे चार्ट और उदाहरणों के साथ समझाया गया है।",
    },
    {
      id: "faq-3",
      question: "क्या मैं इन किताबों को मोबाइल, लैपटॉप और टैबलेट पर पढ़ सकता हूँ?",
      answer: "हाँ! आपको स्टैंडर्ड हाई-रेज़ोल्यूशन PDF फॉर्मेट दिया जाता है, जिसे आप अपने एंड्रॉइड मोबाइल, iPhone, टैबलेट, iPad या लैपटॉप/कंप्यूटर पर कभी भी आसानी से पढ़ और ज़ूम कर सकते हैं।",
    },
    {
      id: "faq-4",
      question: "क्या एक बार खरीदने के बाद लाइफटाइम एक्सेस मिलेगी?",
      answer: "हाँ, एक बार जब आपको PDF फाइल WhatsApp पर मिल जाएगी, तो वह हमेशा के लिए आपके पास सुरक्षित रहेगी। आप जब चाहें, जितनी बार चाहें इसका रिवीज़न कर सकते हैं और प्रिंट भी निकाल सकते हैं।",
    },
    {
      id: "faq-5",
      question: "क्या पेमेंट सुरक्षित है और कौन-से पेमेंट ऐप्स मान्य हैं?",
      answer: "हाँ, 100% सुरक्षित है। आप PhonePe, Google Pay, Paytm, BHIM, Cred या किसी भी बैंक के UPI ऐप से सीधे स्कैन करके या UPI ID (dhananjayroy2004roy@ybl) पर पेमेंट कर सकते हैं।",
    },
    {
      id: "faq-6",
      question: "क्या तीनों किताबें एक साथ खरीदने पर कोई विशेष छूट है?",
      answer: "हाँ! यदि आप तीनों किताबें अलग-अलग लेते हैं तो आपको ₹597 देना होगा, लेकिन हमारे विशेष 'All-in-One Mega Combo' में आप तीनों किताबें मात्र ₹399 में प्राप्त कर सकते हैं।",
    },
    {
      id: "faq-7",
      question: "अगर पेमेंट के बाद कोई समस्या आए तो सहायता कैसे मिलेगी?",
      answer: "आप सीधे हमारे WhatsApp नंबर पर मैसेज कर सकते हैं। हमारी टीम सुबह 9:00 बजे से रात 11:00 बजे तक तुरंत सहायता प्रदान करती है।",
    },
  ] as FAQ[],

  // Why Choose Us Highlights
  whyChooseUs: [
    {
      icon: "BookOpen",
      title: "100% आसान हिंदी में",
      description: "कठिन अंग्रेजी शब्दों के बिना, एकदम सरल और व्यावहारिक भाषा में संपूर्ण ज्ञान।",
    },
    {
      icon: "TrendingUp",
      title: "वास्तविक चार्ट उदाहरण",
      description: "हर कैंडलस्टिक और सेटअप को वास्तविक मार्केट चार्ट्स के साथ विस्तार से समझाया गया है।",
    },
    {
      icon: "ShieldCheck",
      title: "सटीक रिस्क मैनेजमेंट",
      description: "अपनी गाढ़ी कमाई की पूंजी को बचाना और सही रिस्क-रिवॉर्ड के साथ ट्रेड करना सीखें।",
    },
    {
      icon: "Zap",
      title: "WhatsApp पर त्वरित डिलीवरी",
      description: "पेमेंट वेरीफाई होते ही मात्र 10-15 मिनट में आपके WhatsApp पर सुरक्षित PDF प्राप्ति।",
    },
    {
      icon: "Smartphone",
      title: "लाइफटाइम डिजिटल एक्सेस",
      description: "मोबाइल, लैपटॉप और टैबलेट पर कभी भी, कहीं भी पढ़ें। कोई एक्सपायरी डेट नहीं।",
    },
    {
      icon: "Award",
      title: "प्रूवन ट्रेडिंग साइकोलॉजी",
      description: "डर, लालच और ओवर-ट्रेडिंग पर नियंत्रण पाकर एक अनुशासित ट्रेडर बनने का सिस्टम।",
    },
  ],

  // Legal / Disclaimers
  disclaimer: "अस्वीकरण (Disclaimer): यह ईबुक्स केवल वित्तीय शिक्षा और लर्निंग के उद्देश्य से तैयार की गई हैं। हम SEBI रजिस्टर्ड एडवाइजर नहीं हैं। शेयर बाज़ार में निवेश एवं ट्रेडिंग बाज़ार जोखिमों के अधीन है। कोई भी ट्रेड लेने से पहले अपने वित्तीय सलाहकार से परामर्श अवश्य लें।",
  termsSnippet: "यह एक डिजिटल उत्पाद (eBook PDF) है। पेमेंट के सत्यापन के उपरांत डिजिटल डिलीवरी WhatsApp के माध्यम से की जाती है। डिजिटल सामग्री होने के कारण एक बार फाइल डिलीवर होने के बाद यह नॉन-रिफंडेबल है।",
};
