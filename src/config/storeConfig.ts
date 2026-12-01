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
  samplePages: string[];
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
  tagline: "Beginners से Profitable Trader बनने का आसान Hinglish Roadmap",
  authorName: "Dhananjay Kumar",
  youtubeHandle: "Market Panchayat (मार्केट पंचायत)",
  youtubeUrl: "https://www.youtube.com",
  email: "dhananjayrao79923@gmail.com",
  supportPhone: "+91 7992364149",
  supportPhoneHref: "tel:+917992364149",
  location: "Haryana, India",

  // Payment Details (UPI)
  payment: {
    upiId: "dhananjayroy2004roy@ybl",
    upiName: "DHANANJAY KUMAR",
    qrCodeImage: "/assets/aistudio/image_2d530951.png",
    acceptedApps: ["PhonePe", "Google Pay", "Paytm", "BHIM UPI", "Cred", "Amazon Pay", "Any UPI App"],
  },

  // WhatsApp Configuration for Manual Order Verification
  whatsapp: {
    phoneNumber: "917992364149",
    displayNumber: "+91 7992364149",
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
      samplePages: ["/assets/aistudio/image_0e917cee.png"],
      price: 199,
      originalPrice: 999,
      shortDescription: "35+ powerful Candlestick Patterns, real Chart Analysis, सही Entry-Exit और Risk Management सीखें एकदम आसान Hindi में।",
      keyHighlights: [
        "35+ Candlestick Patterns (Bullish, Bearish & Neutral)",
        "सटीक Entry, Stop Loss और Profit Booking levels",
        "Live Market Chart reading और fake breakouts से बचाव",
        "Practical Risk Management और Position Sizing rules",
      ],
      stats: {
        pages: "110+ Pages",
        format: "HD Color PDF",
        language: "आसान Hindi",
        delivery: "WhatsApp Delivery",
      },
      sampleChapters: [
        {
          number: "01",
          title: "Candlestick का Basic Structure और Psychology",
          description: "Open, High, Low, Close और Buyers-Sellers की psychology को आसानी से समझें।",
        },
        {
          number: "02",
          title: "Single Candlestick Patterns",
          description: "Hammer, Hanging Man, Inverted Hammer, Shooting Star, Marubozu और Doji का सही use।",
        },
        {
          number: "03",
          title: "Double Candlestick Patterns",
          description: "Bullish/Bearish Engulfing, Tweezer Top/Bottom, Piercing Line और Dark Cloud Cover।",
        },
        {
          number: "04",
          title: "Triple Candlestick Patterns",
          description: "Morning Star, Evening Star, Three White Soldiers और Three Black Crows की पहचान।",
        },
        {
          number: "05",
          title: "सटीक Entry और Exit Strategy",
          description: "Support और Resistance के साथ Candlestick confirmation लेकर smart trade करना।",
        },
        {
          number: "06",
          title: "Risk Management और Stop Loss Rules",
          description: "Capital safety और 1:2+ Risk-Reward ratio follow करने के practical rules।",
        },
      ],
    },
    {
      id: "zero-to-trader",
      title: "Zero to Trader",
      hindiTitle: "जीरो टू ट्रेडर",
      subtitle: "Complete Trading Guide (Basic to Advanced)",
      edition: "Practical Guide",
      badge: "शुरुआत ZERO से, मंज़िल FINANCIAL FREEDOM तक",
      coverImage: "/assets/aistudio/image_2cbd8719.png",
      samplePages: ["/assets/aistudio/image_8d21d5bd.png"],
      price: 199,
      originalPrice: 999,
      shortDescription: "Stock Market Basic से Advanced तक आसान Hindi में सीखें। Smart Entry-Exit, Risk Management और सही Mindset से बनें एक disciplined Trader।",
      keyHighlights: [
        "Stock Market Basic से Advanced तक complete A-to-Z guide",
        "Smart Entry-Exit planning और Risk Management system",
        "Trading discipline और consistent mindset build करने के तरीके",
        "Fear, Greed और emotions पर control करने के practical steps",
      ],
      stats: {
        pages: "135+ Pages",
        format: "HD Color PDF",
        language: "आसान Hindi",
        delivery: "WhatsApp Delivery",
      },
      sampleChapters: [
        {
          number: "01",
          title: "Stock Market की Basic समझ",
          description: "Share Market कैसे काम करता है? NSE, BSE, Nifty, BankNifty और Trading के types।",
        },
        {
          number: "02",
          title: "Technical Analysis की Strong Foundation",
          description: "Price Action, Support, Resistance और Trend Lines draw करने का सही तरीका।",
        },
        {
          number: "03",
          title: "Chart Patterns और Breakout Trading",
          description: "Double Top/Bottom, Head & Shoulders और Flag & Pole patterns की clear समझ।",
        },
        {
          number: "04",
          title: "Smart Entry, Stop Loss और Profit Booking",
          description: "Trade लेने से पहले proper plan बनाना और बिना panic किए सही exit लेना।",
        },
        {
          number: "05",
          title: "Trading Mindset और Emotion Control",
          description: "FOMO, Over-trading और Revenge trading जैसी गलतियों से बचने का practical formula।",
        },
        {
          number: "06",
          title: "Long-Term Consistency का Roadmap",
          description: "Part-time सीखने से लेकर steady और disciplined Trading habit बनाने का तरीका।",
        },
      ],
    },
    {
      id: "trader-blueprint",
      title: "Trader Blueprint",
      hindiTitle: "30 Days Trading Roadmap",
      subtitle: "Beginner to Profitable Trader Blueprint",
      edition: "Step-by-Step System",
      badge: "सीखें | समझें | लागू करें | सफल बनें",
      coverImage: "/assets/aistudio/image_53b95440.png",
      samplePages: ["/assets/aistudio/image_78857742.png"],
      price: 199,
      originalPrice: 999,
      shortDescription: "एक सही system, clear mindset और proper discipline के साथ आप भी Trading को step-by-step तरीके से सीखकर apply कर सकते हैं।",
      keyHighlights: [
        "Beginners के लिए बिल्कुल zero से आसान और practical भाषा में",
        "Step-by-Step Trading system और daily checklist",
        "Over-trading से बचकर disciplined Trading करने के तरीके",
        "Risk Management और Trading Psychology का complete framework",
      ],
      stats: {
        pages: "125+ Pages",
        format: "HD Color PDF",
        language: "आसान Hindi",
        delivery: "WhatsApp Delivery",
      },
      sampleChapters: [
        {
          number: "01",
          title: "Profitable Trader का Blueprint",
          description: "90% Beginners जो common गलतियां करते हैं, उनसे कैसे बचें और सही rules follow करें।",
        },
        {
          number: "02",
          title: "High-Probability Trading Setups",
          description: "Price Action और Volume पर based reliable setups को identify करना।",
        },
        {
          number: "03",
          title: "Multi-Timeframe Confirmation",
          description: "Higher timeframe trend के साथ lower timeframe पर clean entry लेने का तरीका।",
        },
        {
          number: "04",
          title: "Capital Protection और Drawdown Control",
          description: "अपनी Trading capital को safe रखना और risk को हर trade में limit करना।",
        },
        {
          number: "05",
          title: "Trading Journal और Self-Review System",
          description: "हर trade का record रखकर अपनी mistakes सुधारने और accuracy बढ़ाने की habit।",
        },
        {
          number: "06",
          title: "Daily Routine और Discipline Checklist",
          description: "Market open होने से पहले और close होने के बाद follow करने की simple checklist।",
        },
      ],
    },
  ] as Book[],

  // Special 3-in-1 Combo Offer
  comboOffer: {
    id: "combo-all-3",
    title: "All-in-One 3 Books Mega Combo",
    hindiTitle: "तीनों Trading Books का Complete Bundle",
    subtitle: "Candlestick Mastery + Zero to Trader + Trader Blueprint",
    price: 399,
    originalPrice: 2997,
    discountPercentage: 86,
    badge: "MOST POPULAR - SAVE ₹2,598",
    description: "तीनों premium PDF eBooks का complete set पाएं सिर्फ ₹399 में। Basic knowledge, Candlestick Patterns और step-by-step Trading system एक ही Combo में!",
    features: [
      "तीनों PDF eBooks का lifetime access",
      "370+ Pages का practical Hindi + English content",
      "Candlestick, Technical Analysis और Psychology एक साथ",
      "Mobile, Tablet और Laptop पर कभी भी पढ़ें",
      "Payment के बाद WhatsApp पर 10-15 मिनट में delivery",
      "Free Trading checklist और quick-reference points शामिल",
    ],
    includedBookIds: ["candlestick-mastery", "zero-to-trader", "trader-blueprint"],
  } as ComboOffer,

  // Student & Reader Reviews
  reviews: [
    {
      id: "r1",
      name: "Rohit Verma",
      role: "Intraday & Swing Trader",
      city: "Indore, MP",
      rating: 5,
      comment: "Candlestick Mastery book ने मेरा chart देखने का तरीका बिल्कुल बदल दिया। पहले मैं हर candle पर बिना सोचे trade लेकर loss करता था, अब Support और Resistance पर proper pattern बनने का wait करता हूँ। इसकी Hindi बहुत simple और clear है।",
      date: "2 दिन पहले",
      purchasedBook: "Candlestick Mastery",
    },
    {
      id: "r2",
      name: "Amit Patel",
      role: "Beginner Trader",
      city: "Ahmedabad, Gujarat",
      rating: 5,
      comment: "मैंने 3-Books वाला Combo Offer लिया था। Payment का screenshot भेजने के 10 मिनट के अंदर WhatsApp पर तीनों PDF मिल गए। Zero to Trader book Beginners के लिए बहुत helpful है, हर topic आसान examples से समझाया गया है।",
      date: "5 दिन पहले",
      purchasedBook: "All-in-One Mega Combo",
    },
    {
      id: "r3",
      name: "Sunil Sharma",
      role: "Part-time Trader",
      city: "Jaipur, Rajasthan",
      rating: 5,
      comment: "Trader Blueprint में Risk Management और Stop Loss वाला chapter मुझे सबसे ज्यादा पसंद आया। इसने मुझे over-trading से बचाया। ₹199 में इतना practical content मिलना वाकई बहुत अच्छा है।",
      date: "1 हफ़्ते पहले",
      purchasedBook: "Trader Blueprint",
    },
    {
      id: "r4",
      name: "Pooja Mishra",
      role: "Equity Trader",
      city: "Lucknow, UP",
      rating: 5,
      comment: "English trading books के heavy terms समझना मुश्किल लगता था, लेकिन Market Panchayat की book में हर Candlestick Pattern को Indian market charts और आसान Hindi में समझाया गया है। Beginners के लिए बहुत useful है।",
      date: "2 हफ़्ते पहले",
      purchasedBook: "Candlestick Mastery",
    },
  ] as Review[],

  // Frequently Asked Questions
  faqs: [
    {
      id: "faq-1",
      question: "Payment करने के बाद मुझे eBook (PDF) कैसे मिलेगी?",
      answer: "UPI से Payment करने के बाद आप 'Send Payment Screenshot on WhatsApp' button पर click करके payment screenshot भेजें। Payment verify होते ही 10 से 15 मिनट के अंदर आपके WhatsApp पर सीधे high-quality PDF file भेज दी जाएगी।",
    },
    {
      id: "faq-2",
      question: "क्या ये Books Beginners के लिए समझना आसान हैं?",
      answer: "हाँ, बिल्कुल! Market Panchayat की Trading Books खास तौर पर Beginners और retail traders के लिए तैयार की गई हैं। Concepts को Basic से Advanced तक आसान Hindi में practical examples और real charts के साथ समझाया गया है।",
    },
    {
      id: "faq-3",
      question: "क्या मैं इन PDF Books को Mobile, Laptop और Tablet पर पढ़ सकता हूँ?",
      answer: "हाँ! आपको standard high-resolution PDF format मिलता है, जिसे आप अपने Android phone, iPhone, Tablet या Laptop पर कभी भी आराम से पढ़ और zoom कर सकते हैं।",
    },
    {
      id: "faq-4",
      question: "क्या एक बार खरीदने के बाद Lifetime Access मिलेगी?",
      answer: "हाँ, एक बार WhatsApp पर PDF मिलने के बाद वह हमेशा के लिए आपके device में safe रहेगी। आप जब चाहें revision कर सकते हैं और चाहें तो print भी निकलवा सकते हैं।",
    },
    {
      id: "faq-5",
      question: "क्या UPI Payment safe है और कौन-से Apps से पेमेंट कर सकते हैं?",
      answer: "हाँ, 100% safe है। आप PhonePe, Google Pay, Paytm, BHIM या किसी भी bank के UPI app से QR code scan करके या UPI ID (dhananjayroy2004roy@ybl) पर payment कर सकते हैं।",
    },
    {
      id: "faq-6",
      question: "तीनों Books एक साथ लेने पर कोई Combo Offer है?",
      answer: "हाँ! अलग-अलग तीनों Books लेने पर ₹597 लगते हैं, लेकिन हमारे 'All-in-One 3 Books Mega Combo' में आपको तीनों PDF eBooks सिर्फ ₹399 में मिल जाती हैं।",
    },
    {
      id: "faq-7",
      question: "अगर Payment या Delivery में कोई issue आए तो help कैसे मिलेगी?",
      answer: "आप सीधे हमारे WhatsApp या support phone (+91 7992364149) पर message या call कर सकते हैं, या dhananjayrao79923@gmail.com पर email कर सकते हैं।",
    },
  ] as FAQ[],

  // Why Choose Us Highlights
  whyChooseUs: [
    {
      icon: "BookOpen",
      title: "आसान Hindi & English Mix",
      description: "कठिन words के बिना, एकदम simple और friendly भाषा में Basic से Advanced तक complete knowledge।",
    },
    {
      icon: "TrendingUp",
      title: "Real Chart Examples",
      description: "हर Candlestick Pattern और Trading setup को real market charts और step-by-step examples से समझाया गया है।",
    },
    {
      icon: "ShieldCheck",
      title: "Smart Risk Management",
      description: "अपनी capital को safe रखना, सही Stop Loss लगाना और disciplined Profit Booking करना सीखें।",
    },
    {
      icon: "Zap",
      title: "Fast WhatsApp Delivery",
      description: "Payment verify होते ही सिर्फ 10-15 मिनट के अंदर आपके WhatsApp पर safe PDF delivery।",
    },
    {
      icon: "Smartphone",
      title: "Lifetime Digital Access",
      description: "Mobile, Tablet और Laptop पर कभी भी, कहीं भी पढ़ें। कोई expiry limit नहीं।",
    },
    {
      icon: "Award",
      title: "Practical Trading Mindset",
      description: "Fear, greed और over-trading को control करके एक disciplined trader बनने का practical system।",
    },
  ],

  // Legal / Important Note (Displayed exclusively on the separate Important Note page)
  importantNote: "यह कोई Get Rich Quick Scheme नहीं है। यह educational practical material है। Trading में financial risk होता है और कोई profit guarantee नहीं है।",
  disclaimer: "यह कोई Get Rich Quick Scheme नहीं है। यह educational practical material है। Trading में financial risk होता है और कोई profit guarantee नहीं है।",
  termsSnippet: "यह एक digital product (eBook PDF) है। Payment verify होने के बाद PDF की delivery WhatsApp के जरिए की जाती है।",
};
