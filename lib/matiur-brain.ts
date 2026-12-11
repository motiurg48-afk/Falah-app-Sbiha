// Matiur's AI knowledge brain: language auto-detection + a comprehensive
// keyword-intent knowledge base covering ARSIAN SMART AGRO's feed, poultry rearing,
// pack sizes, shipping, payments, policies, wholesale and product care — in bn / en / hi / ur.

export type Lang = 'bn' | 'en' | 'hi' | 'ur';

export type ProductInfo = {
  id?: string;
  slug?: string;
  title?: string;
  name?: string;
  category?: string;
  basePrice?: number;
  price?: number;
  fabric?: string;
  description?: string;
};

type Answer = Record<Lang, string>;

export function findProductInText(text: string, products: ProductInfo[]): ProductInfo | null {
  const s = text.toLowerCase();
  for (const p of products) {
    const title = (p.title ?? p.name ?? '').toLowerCase();
    if (title && s.includes(title)) return p;
  }
  return null;
}

export function detectLang(text: string): Lang {
  if (/[\u0980-\u09FF]/.test(text)) return 'bn'; // Bengali script
  if (/[\u0900-\u097F]/.test(text)) return 'hi'; // Devanagari
  if (/[\u0600-\u06FF]/.test(text)) return 'ur'; // Arabic/Urdu script
  return 'en';
}

// English keyword detection: match on word boundaries for latin script to
// avoid false hits inside longer words.
function hasEn(s: string, words: string[]): boolean {
  return words.some((w) => new RegExp(`(^|[^a-z])${w}([^a-z]|$)`, 'i').test(s));
}

type Intent = {
  match: (s: string) => boolean;
  answer: Answer;
};

const INTENTS: Intent[] = [
  // ---------- FEED & NUTRITION ----------
  {
    match: (s) =>
      hasEn(s, ['feed', 'broiler', 'layer', 'desi', 'duck', 'mash', 'pellet', 'nutrition', 'protein']) ||
      s.includes('ফিড') || s.includes('খাদ্য') || s.includes('ব্রয়লার') || s.includes('লেয়ার') || s.includes('দেশি') || s.includes('হাঁস') || s.includes('পেলেট') ||
      s.includes('फीड') || s.includes('ब्रॉयलर') || s.includes('लेयर') || s.includes('देसी') || s.includes('बत्तख') ||
      s.includes('فیڈ') || s.includes('برائیلر') || s.includes('لیئر') || s.includes('بتخ'),
    answer: {
      bn: 'ফিড নির্বাচনে আমরা সাহায্য করি:\n• ব্রয়লার: স্টার্টার (০-১৪ দিন), গ্রোয়ার, ফিনিশার\n• লেয়ার: চিক স্টার্টার, গ্রোয়ার, লেয়ার ফিড (ডিম উৎপাদনের জন্য)\n• দেশি মুরগি ও হাঁসের জন্য বিশেষ ফিড\nপ্যাক সাইজ ১ কেজি থেকে ৫০ কেজি পর্যন্ত। আপনার মুরগির সংখ্যা ও বয়স জানালে সঠিক ফিড ও পরিমাণ বাছাই করে দেব।',
      en: 'We help you pick the right feed:\n• Broiler: Starter (0-14 days), Grower, Finisher\n• Layer: Chick starter, Grower, Layer feed (for egg production)\n• Special feed for desi chicken and ducks\nPack sizes from 1 kg to 50 kg. Tell me your bird count and age and I will suggest the right feed and quantity.',
      hi: 'सही फीड चुनने में मदद:\n• ब्रॉयलर: स्टार्टर (0-14 दिन), ग्रोअर, फिनिशर\n• लेयर: चिक स्टार्टर, ग्रोअर, लेयर फीड (अंडे के लिए)\n• देसी मुर्गी और बत्तख के लिए विशेष फीड\nपैक साइज़ 1 किलो से 50 किलो तक। अपने पक्षियों की संख्या और उम्र बताएं, सही फीड सुझा देंगे।',
      ur: 'درست فیڈ کا انتخاب:\n• برائلر: اسٹارٹر (0-14 دن)، گروئر، فنشا\r\n• لیئر: چک اسٹارٹر، گروئر، لیئر فیڈ (انڈے کے لیے)\n• دیسی مرغی اور بتخ کے لیے خاص فیڈ\nپیک سائز 1 کلو سے 50 کلو تک۔ اپنے پرندوں کی تعداد اور عمر بتائیں، مناسب فیڈ تجویز کریں گے۔',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['poultry', 'chicken', 'hen', 'chick', 'bird', 'rearing', 'incubator', 'cage', 'drinker', 'feeder', 'heater']) ||
      s.includes('হাঁস-মুরগি') || s.includes('মুরগি') || s.includes('মুরগী') || s.includes('বাচ্চা') || s.includes('খোঁপা') || s.includes('পালন') || s.includes('ইনকিউবেটর') ||
      s.includes('मुर्गी') || s.includes('चूजा') || s.includes('पालन') || s.includes('पिंजरा') ||
      s.includes('مرغی') || s.includes('چوزہ') || s.includes('پالن') || s.includes('پنجڑا'),
    answer: {
      bn: 'হাঁস-মুরগি পালনের সব উপকরণ আমাদের আছে: পানীয় (drinker), ফিডার, খাঁচা/কেজ, হিটার/ব্রুডিং সরঞ্জাম, ইনকিউবেটর, ভিটামিন ও সাপ্লিমেন্ট। পালন শুরু করতে চাইলে বলুন কত বাচ্চা নিতে চান — সে অনুযায়ী পুরো সেটআপের তালিকা সাজিয়ে দেব, ইনশাআল্লাহ।',
      en: 'We stock everything for poultry rearing: drinkers, feeders, cages, heaters/brooding equipment, incubators, vitamins and supplements. If you are starting a flock, tell me how many chicks you plan to keep and I will suggest a complete setup list.',
      hi: 'मुर्गी पालन का सारा सामान हमारे पास है: पानी के पात्र (drinker), फीडर, पिंजरे, हीटर/ब्रूडिंग उपकरण, इनक्यूबेटर, विटामिन और सप्लीमेंट। शुरुआत करनी है तो बताएं कितने चूजे रखेंगे — पूरा सेटअप सुझा देंगे।',
      ur: 'پالن کا سامان ہمارے پاس ہے: پانی کے برتن (drinker)، فیڈر، پنجرے، هیٹر/بروڈنگ آلات، انکیوبیٹر، وٹامن اور سپلیمنٹس۔ شروعات کرنی ہو تو بتائیں کتنے چوزے رکھنے ہیں — مکمل سیٹ اپ تجویز کریں گے۔',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['seed', 'sapling', 'fertilizer', 'manure', 'pesticide', 'compost', 'soil', 'crop', 'plant', 'garden']) ||
      s.includes('বীজ') || s.includes('চারা') || s.includes('সার') || s.includes('কীটনাশক') || s.includes('ফসল') || s.includes('গাছ') ||
      s.includes('बीज') || s.includes('पौधा') || s.includes('खाद') || s.includes('फसल') ||
      s.includes('بیج') || s.includes('پودہ') || s.includes('کھاد') || s.includes('فصل'),
    answer: {
      bn: 'কৃষি বিভাগে আছে: সবজি ও ফসলের বীজ, চারা, জৈব ও রাসায়নিক সার, কীটনাশক এবং মাটির যত্নের পণ্য। কোন ফসল/সবজি চাষ করতে চান জানালে ঋতু অনুযায়ী বীজ ও সারের পরামর্শ দেব। বড় জমির জন্য পাইকারি দরও আছে।',
      en: 'For agriculture we have: vegetable and crop seeds, saplings, organic and chemical fertilizers, pesticides and soil-care products. Tell me which crop or vegetable you plan to grow and I will suggest season-appropriate seeds and fertilizer. Bulk rates available for larger plots.',
      hi: 'कृषि में हमारे पास: सब्जी और फसल के बीज, पौधे, जैविक और रासायनिक खाद, कीटनाशक और मिट्टी देखभाल उत्पाद। बताएं कौन सी फसल लगानी है — मौसम के अनुसार बीज और खाद सुझा देंगे। बड़े खेत के लिए थोक दर भी उपलब्ध।',
      ur: 'زراعت میں ہمارے پاس: سبزیوں اور فصلوں کے بیج، پودے، نامیاتی اور کیمیاوی کھاد، کیڑے مار دوا اور مٹی کی دیکھ بھال۔ بتائیں کون سی فصل لگانا ہے — موسم کے مطابق بیج اور کھاد تجویز کریں گے۔ بڑے کھیت کے لیے تھوک ریٹ موجود۔',
    },
  },

  // ---------- PACK SIZE / WEIGHT / BATCH ----------
  {
    match: (s) =>
      hasEn(s, ['pack', 'size', 'weight', 'kg', 'quantity', 'batch', 'amount', 'bulk size']) ||
      s.includes('প্যাক') || s.includes('ওজন') || s.includes('কেজি') || s.includes('পরিমাণ') || s.includes('ব্যাচ') ||
      s.includes('पैक') || s.includes('वजन') || s.includes('किलो') || s.includes('मात्रा') || s.includes('बैच') ||
      s.includes('پیک') || s.includes('وزن') || s.includes('کلو') || s.includes('مقدار') || s.includes('بیچ'),
    answer: {
      bn: 'প্যাক সাইজ ও ওজন: বেশিরভাগ ফিড ও এগ্রো পণ্য ১ কেজি, ৫ কেজি, ২৫ কেজি ও ৫০ কেজি প্যাকে পাওয়া যায়। প্রোডাক্ট পেজ থেকে আপনার পছন্দের প্যাক/ওজন বেছে নিতে পারবেন, আর পছন্দের ব্যাচ বা নির্দিষ্ট পরিমাণ থাকলে অর্ডার ফর্মের "বিশেষ নির্দেশাবলী" ঘরে লিখে দিন — সেভাবেই সরবরাহ করা হবে।',
      en: 'Pack sizes & weights: most feed and agro products come in 1 kg, 5 kg, 25 kg and 50 kg packs. Choose your preferred pack/weight on the product page; for a specific batch or quantity, write it in the "Special instructions" box on the order form and we will supply accordingly.',
      hi: 'पैक साइज़ और वजन: ज़्यादातर फीड और एग्रो उत्पाद 1 किलो, 5 किलो, 25 किलो और 50 किलो पैक में मिलते हैं। प्रोडक्ट पेज से अपना पैक/वजन चुनें; विशेष बैच या मात्रा के लिए ऑर्डर फॉर्म के "विशेष निर्देश" बॉक्स में लिख दें — उसी हिसाब से सप्लाई होगी।',
      ur: 'پیک سائز اور وزن: زیادہ تر فیڈ اور ایگرو مصنوعات 1 کلو، 5 کلو، 25 کلو اور 50 کلو پیک میں ملتے ہیں۔ پروڈکٹ پیج سے اپنا پیک/وزن منتخب کریں؛ خاص بیچ یا مقدار کے لیے آرڈر فارم کے "خصوصی ہدایات" باکس میں لکھ دیں — اسی حساب سے سپلائی ہوگی۔',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['custom', 'customize', 'special instructions', 'note box', 'my own quantity']) ||
      s.includes('কাস্টম') || s.includes('নিজের পরিমাণ') || s.includes('বিশেষ নির্দেশ') ||
      s.includes('कस्टम') || s.includes('विशेष निर्देश') ||
      s.includes('کسٹم') || s.includes('خصوصی ہدایات'),
    answer: {
      bn: 'কাস্টম প্যাক/ওজন আমাদের বিশেষত্ব! অর্ডার করার সময় "বিশেষ নির্দেশাবলী" ঘরে লিখে দিন আপনার প্রয়োজন — যেমন "২৫ কেজি প্যাক, ব্যাচ B-101" বা "৩০ কেজি খুশি মতো ভাগ করে দিন"। আমরা সেই অনুযায়ী প্যাক ও দাম ঠিক করে ফোনে কনফার্ম করব। কাস্টম অর্ডারে ২-৩ দিন বেশি সময় লাগে।',
      en: 'Custom packs & weights are our speciality! While ordering, write your requirement in the "Special instructions" box — e.g. "25 kg pack, Batch B-101" or "split 30 kg as I like". We will arrange the pack and price and confirm by phone. Custom orders take 2-3 extra days.',
      hi: 'कस्टम पैक/वजन हमारी विशेषता! ऑर्डर करते समय "विशेष निर्देश" बॉक्स में अपनी ज़रूरत लिखें — जैसे "25 किलो पैक, बैच B-101"। हम उसी हिसाब से पैक और दाम तय करके फोन पर कन्फर्म करेंगे। कस्टम ऑर्डर में 2-3 दिन अतिरिक्त लगते हैं।',
      ur: 'کسٹم پیک/وزن ہماری خصوصیت! آرڈر کرتے وقت "خصوصی ہدایات" باکس میں اپنی ضرورت لکھ دیں — جیسے "25 کلو پیک، بیچ B-101"۔ ہم اسی حساب سے پیک اور قیمت طے کر کے فون پر کنفرم کریں گے۔ کسٹم آرڈر میں 2-3 دن اضافی لگتے ہیں۔',
    },
  },

  // ---------- SHIPPING & LOGISTICS ----------
  {
    match: (s) =>
      hasEn(s, ['ship', 'shipping', 'deliver', 'delivery', 'courier', 'charge', 'days', 'reach', 'village', 'pincode', 'pin', 'india post', 'bluedart', 'delhivery', 'dtdc']) ||
      s.includes('ডেলিভারি') || s.includes('শিপিং') || s.includes('কুরিয়ার') || s.includes('গ্রাম') || s.includes('পিন') ||
      s.includes('डिलीवरी') || s.includes('शिपिंग') || s.includes('कूरियर') || s.includes('गाँव') || s.includes('पिन') ||
      s.includes('ڈیلیوری') || s.includes('شپنگ') || s.includes('کوریئر') || s.includes('گاؤں') || s.includes('پن'),
    answer: {
      bn: 'ডেলিভারি সম্পর্কে বিস্তারিত:\n• পশ্চিমবঙ্গ: শিপিং ₹৫০, সাধারণত ৩-৫ দিনে পৌঁছে যায়।\n• ভারতের অন্য রাজ্য: ₹৯০-₹১২০, সাধারণত ৫-৮ দিন।\nগ্রাম ও সব পিনকোডে পৌঁছে দিই — India Post, BlueDart, Delhivery ও DTDC-র মাধ্যমে। অর্ডারের পর কুরিয়ার নাম ও ট্র্যাকিং নম্বর জানিয়ে দেওয়া হবে, সাইটের "Track Order" দিয়ে লাইভ অবস্থান দেখতে পারবেন।',
      en: 'Shipping details:\n• West Bengal: ₹50 shipping, usually delivered in 3-5 days.\n• Rest of India: ₹90-₹120, usually 5-8 days.\nWe deliver to villages and every pincode via India Post, BlueDart, Delhivery and DTDC. After your order you will get the courier name and tracking number, and you can follow it live using "Track Order" on the site.',
      hi: 'शिपिंग विवरण:\n• पश्चिम बंगाल: ₹50 शिपिंग, आमतौर पर 3-5 दिन में।\n• बाकी भारत: ₹90-₹120, आमतौर पर 5-8 दिन।\nहम India Post, BlueDart, Delhivery और DTDC से गाँव और हर पिनकोड तक डिलीवरी करते हैं। ऑर्डर के बाद कूरियर का नाम और ट्रैकिंग नंबर मिलेगा, साइट के "Track Order" से लाइव देख सकते हैं।',
      ur: 'شپنگ کی تفصیل:\n• مغربی بنگال: ₹50 شپنگ، عام طور پر 3-5 دن میں۔\n• باقی ہندوستان: ₹90-₹120، عام طور پر 5-8 دن۔\nہم India Post، BlueDart، Delhivery اور DTDC کے ذریعے گاؤں اور ہر پن کوڈ تک ڈیلیوری کرتے ہیں۔ آرڈر کے بعد کوریئر کا نام اور ٹریکنگ نمبر ملے گا، سائٹ کے "Track Order" سے لائیو دیکھ سکتے ہیں۔',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['track', 'tracking', 'awb', 'where is my order', 'order status']) ||
      s.includes('ট্র্যাক') || s.includes('কোথায় আমার') || s.includes('অর্ডার স্ট্যাটাস') ||
      s.includes('ट्रैक') || s.includes('मेरा ऑर्डर कहाँ') || s.includes('ऑर्डर स्थिति') ||
      s.includes('ٹریک') || s.includes('میرا آرڈر کہاں') || s.includes('آرڈر اسٹیٹس'),
    answer: {
      bn: 'অর্ডার ট্র্যাক করা খুব সহজ: হোমপেজের ওপরে "Track Order" বোতামে ক্লিক করে আপনার Order ID (যেমন ORD-...) বা ফোন নম্বর দিন। প্যাকেজ শিপ হওয়ার পর কুরিয়ারের নাম, AWB/ট্র্যাকিং নম্বর ও ডাইরেক্ট ট্র্যাকিং লিংক সেখানে দেখতে পাবেন।',
      en: 'Tracking is easy: click "Track Order" at the top of the homepage and enter your Order ID (like ORD-...) or your phone number. Once shipped, you will see the courier name, AWB/tracking number and a direct tracking link there.',
      hi: 'ट्रैक करना आसान है: होमपेज के ऊपर "Track Order" पर क्लिक करें और अपनी Order ID (जैसे ORD-...) या फोन नंबर डालें। शिप होने के बाद कूरियर का नाम, AWB/ट्रैकिंग नंबर और सीधा ट्रैकिंग लिंक वहीं दिखेगा।',
      ur: 'ٹریکنگ آسان ہے: ہوم پیج کے اوپر "Track Order" پر کلک کریں اور اپنی Order ID (جیسے ORD-...) یا فون نمبر ڈالیں۔ شپ ہونے کے بعد کوریئر کا نام، AWB/ٹریکنگ نمبر اور سیدھا ٹریکنگ لنک وہیں نظر آئے گا۔',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['cancel', 'change my order', 'modify', 'address change']) ||
      s.includes('বাতিল') || s.includes('পরিবর্তন') || s.includes('ঠিকানা বদল') ||
      s.includes('रद्द') || s.includes('बदलना') || s.includes('पता बदल') ||
      s.includes('کینسل') || s.includes('منسوخ') || s.includes('تبدیلی') || s.includes('پتہ بدل'),
    answer: {
      bn: 'অর্ডার বাতিল/পরিবর্তন: প্যাকেজ শিপ হওয়ার আগে পর্যন্ত অর্ডার বাতিল বা ঠিকানা পরিবর্তন করা যায় — হোয়াটসঅ্যাপে (+91 9239030490) Order ID দিয়ে জানান। শিপ হওয়ার পরে বাতিল সম্ভব নয়, তবে ডেলিভারির পর ৭ দিনের রিটার্ন পলিসি প্রযোজ্য।',
      en: 'Cancellation & changes: you can cancel or change the delivery address any time before your parcel ships — message us on WhatsApp (+91 9239030490) with your Order ID. Once shipped, cancellation is not possible, but our 7-day return policy still applies after delivery.',
      hi: 'रद्द/बदलाव: पार्सल शिप होने से पहले तक ऑर्डर रद्द या पता बदला जा सकता है — WhatsApp (+91 9239030490) पर Order ID के साथ बताएँ। शिप होने के बाद रद्द नहीं होगा, लेकिन डिलीवरी के बाद 7-दिन की रिटर्न पॉलिसी लागू।',
      ur: 'کینسل/تبدیلی: پارسل شپ ہونے سے پہلے تک آرڈر کینسل یا پتہ بدلا جا سکتا ہے — WhatsApp (+91 9239030490) پر Order ID کے ساتھ بتائیں۔ شپ ہونے کے بعد کینسل ممکن نہیں، لیکن ڈیلیوری کے بعد 7 دن کی ریٹرن پالیسی لاگو ہے۔',
    },
  },

  // ---------- PAYMENTS & DISCOUNTS ----------
  {
    match: (s) =>
      hasEn(s, ['pay', 'payment', 'cod', 'cash on', 'upi', 'gpay', 'phonepe', 'bank', 'transfer', 'advance']) ||
      s.includes('পেমেন্ট') || s.includes('অগ্রিম') || s.includes('ক্যাশ') ||
      s.includes('भुगतान') || s.includes('अग्रिम') || s.includes('कैश') ||
      s.includes('ادائیگی') || s.includes('ادھار') || s.includes('کیش'),
    answer: {
      bn: 'পেমেন্টের সুবিধা:\n• ক্যাশ অন ডেলিভারি (COD) — পণ্য হাতে পেয়ে টাকা দিন (ছোট COD চার্জ প্রযোজ্য)।\n• প্রিপেইড: PhonePe/GPay — +91 9239030490, অথবা সরাসরি ব্যাংক ট্রান্সফার — পাঞ্জাব ন্যাশনাল ব্যাংক।\nপ্রিপেইডে পেমেন্ট করে UTR/ট্রানজেকশন নম্বর ও স্ক্রিনশট অর্ডার ফর্মে দিলেই হবে। প্রিপেইডে সাধারণত ছোট ডিসকাউন্টও পাওয়া যায় — কুপন কোড চেক করুন!',
      en: 'Payment options:\n• Cash on Delivery (COD) — pay when the parcel arrives (small COD charge applies).\n• Prepaid: PhonePe/GPay on +91 9239030490, or direct bank transfer to Punjab National Bank.\nAfter paying, just enter the UTR/transaction number and upload the screenshot in the order form. Prepaid orders often get a small discount — do check the coupon field!',
      hi: 'भुगतान विकल्प:\n• कैश ऑन डिलीवरी (COD) — पार्सल आने पर भुगतान (छोटा COD चार्ज लागू)।\n• प्रीपेड: PhonePe/GPay +91 9239030490 पर, या सीधा बैंक ट्रांसफर पंजाब नेशनल बैंक में।\nभुगतान के बाद UTR/ट्रांज़ैक्शन नंबर और स्क्रीनशॉट ऑर्डर फॉर्म में दे दें। प्रीपेड पर अक्सर छोटी छूट मिलती है — कूपन ज़रूर देखें!',
      ur: 'ادائیگی کے آپشن:\n• کیش آن ڈیلیوری (COD) — پارسل آنے پر ادائیگی (معمولی COD چارجز لاگو)۔\n• پری پیڈ: PhonePe/GPay +91 9239030490 پر، یا براہِ راست بینک ٹرانسفر پنجاب نیشنل بینک میں۔\nادائیگی کے بعد UTR/ٹرانزکشن نمبر اور اسکرین شاٹ آرڈر فارم میں دے دیں۔ پری پیڈ پر اکثر معمولی رعایت ملتی ہے — کوپن ضرور دیکھیں!',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['coupon', 'promo', 'discount', 'offer', 'code arsian', 'arsian10']) ||
      s.includes('কুপন') || s.includes('প্রোমো') || s.includes('ছাড়') || s.includes('ডিসকাউন্ট') || s.includes('অফার') ||
      s.includes('कूपन') || s.includes('प्रोमो') || s.includes('छूट') || s.includes('डिस्काउंट') || s.includes('ऑफर') ||
      s.includes('کوپن') || s.includes('پرومو') || s.includes('رعایت') || s.includes('ڈسکاؤنٹ') || s.includes('آفر'),
    answer: {
      bn: 'ডিসকাউন্টের জন্য চেকআউটে "প্রোমো কোড" ঘরে কোডটি লিখে Apply চাপুন — যেমন ARSIAN10 (১০% ছাড়)। সব চালু অফার জানতে হোয়াটসঅ্যাপে মেসেজ করতে পারেন। বিশেষ উপলক্ষে বড় ডিসকাউন্ট চালু হয়!',
      en: 'For discounts, type your code in the "Promo Code" box at checkout and tap Apply — for example ARSIAN10 (10% off). Message us on WhatsApp to know every active offer. Bigger discounts run on special occasions!',
      hi: 'छूट के लिए चेकआउट पर "प्रोमो कोड" बॉक्स में कोड डालकर Apply दबाएँ — जैसे ARSIAN10 (10% छूट)। सभी चालू ऑफर जानने के लिए WhatsApp पर मैसेज करें। खास मौकों पर बड़ी छूट चलती है!',
      ur: 'رعایت کے لیے چیک آؤٹ پر "پرومو کوڈ" باکس میں کوڈ لکھ کر Apply دبائیں — مثلاً ARSIAN10 (10% رعایت)۔ تمام جاری آفرز جاننے کے لیے واٹس ایپ پر میسج کریں۔ خاص مواقع پر بڑی رعایتیں ہوتی ہیں!',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['invoice', 'receipt', 'bill', 'pdf']) ||
      s.includes('ইনভয়েস') || s.includes('রশিদ') || s.includes('বিল') ||
      s.includes('इनवॉइस') || s.includes('रसीद') || s.includes('बिल') ||
      s.includes('انوائس') || s.includes('رسید') || s.includes('بل'),
    answer: {
      bn: 'অর্ডার কনফার্ম হওয়ার পরই "Download PDF Invoice" বোতাম পাবেন — সেখানে Order ID, পণ্য, শিপিং, ডিসকাউন্ট ও টোটালসহ পূর্ণ ক্যাশ মেমো ডাউনলোড হয়। অ্যাডমিন থেকেও আপনার অর্ডারের ইনভয়েস বানানো হয় প্রয়োজনে।',
      en: 'Right after your order is confirmed you get a "Download PDF Invoice" button — it generates a full cash memo with Order ID, items, shipping, discount and totals. We can also issue an invoice for any past order from our side if needed.',
      hi: 'ऑर्डर कन्फर्म होते ही "Download PDF Invoice" बटन मिलता है — उसमें Order ID, आइटम, शिपिंग, छूट और टोटल सहित पूरी कैश मेमो डाउनलोड होती है। ज़रूरत पर पुराने ऑर्डर का इनवॉइस हमारी तरफ से भी बन जाता है।',
      ur: 'آرڈر کانفرم ہوتے ہی "Download PDF Invoice" بٹن ملتا ہے — اس میں Order ID، آئٹمز، شپنگ، رعایت اور ٹوٹل سمیت مکمل کیش میمو ڈاؤن لوڈ ہوتی ہے۔ ضرورت پر پرانے آرڈر کی انوائس ہماری طرف سے بھی بن جاتی ہے۔',
    },
  },

  // ---------- RETURNS & POLICIES ----------
  {
    match: (s) =>
      hasEn(s, ['return', 'exchange', 'refund', 'replace', 'money back']) ||
      s.includes('রিটার্ন') || s.includes('এক্সচেঞ্জ') || s.includes('ফেরত') || s.includes('রিফান্ড') ||
      s.includes('रिटर्न') || s.includes('एक्सचेंज') || s.includes('वापसी') || s.includes('रिफंड') ||
      s.includes('ریٹرن') || s.includes('ایکسچینج') || s.includes('واپسی') || s.includes('رقم واپس'),
    answer: {
      bn: 'রিটার্ন/এক্সচেঞ্জ পলিসি: ডেলিভারির ৭ দিনের মধ্যে ত্রুটিপূর্ণ বা ক্ষতিগ্রস্ত পণ্যের ক্ষেত্রে রিটার্ন/রিপ্লেসমেন্ট গ্রহণ করা হয়। বাধ্যতামূলক: আনবক্সিং ভিডিও — পার্সেল খোলার সময় ভিডিও করতে হবে। সাইটের "Request Return" ফর্মে Order ID ও কারণ লিখে জমা দিন, আর আনবক্সিং ভিডিও WhatsApp-এ (+91 9239030490) পাঠান। রিফান্ড অনুমোদনের পর ৫-৭ দিনে ফেরত দেওয়া হয়।',
      en: 'Return/Exchange policy: returns or replacements are accepted within 7 days of delivery for defective or damaged products. A mandatory unboxing video is required — record while opening the parcel. Submit the "Request Return" form on the site with your Order ID and reason, and send the unboxing video to WhatsApp (+91 9239030490). Approved refunds are processed within 5-7 days.',
      hi: 'रिटर्न/एक्सचेंज पॉलिसी: डिलीवरी के 7 दिन के भीतर खराब या क्षतिग्रस्त उत्पाद पर रिटर्न/रिप्लेसमेंट स्वीकार्य है। अनबॉक्सिंग वीडियो अनिवार्य है — पार्सल खोलते समय रिकॉर्ड करें। साइट के "Request Return" फॉर्म में Order ID और कारण भरें, और अनबॉक्सिंग वीडियो WhatsApp (+91 9239030490) पर भेजें। स्वीकृत रिफंड 5-7 दिन में वापस होता है।',
      ur: 'ریٹرن/ایکسچینج پالیسی: ڈیلیوری کے 7 دن کے اندر خراب یا نقصانزدہ پروڈکٹ پر ریٹرن/ریپلیسمنٹ قبول ہے۔ ان باکسنگ ویڈیو لازمی ہے — پارسل کھولتے وقت ریکارڈ کریں۔ سائٹ کے "Request Return" فارم میں Order ID اور وجہ درج کریں، اور ویڈیو WhatsApp (+91 9239030490) پر بھیجیں۔ منظور شدہ رقوم 5-7 دن میں واپس ہوتی ہیں۔',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['unbox', 'video', 'damage', 'damaged', 'broken', 'claim']) ||
      s.includes('আনবক্সিং') || s.includes('ভিডিও') || s.includes('ক্ষতিগ্রস্ত') || s.includes('ভাঙা') ||
      s.includes('अनबॉक्सिंग') || s.includes('वीडियो') || s.includes('क्षतिग्रस्त') || s.includes('टूटा') ||
      s.includes('ان باکسنگ') || s.includes('ویڈیو') || s.includes('ٹوٹا') || s.includes('نقصان'),
    answer: {
      bn: 'ক্ষতিগ্রস্ত পণ্যের দাবি: পার্সেল খোলার সম্পূর্ণ ভিডিও (আনবক্সিং ভিডিও) ছাড়া কোনো দাবি গ্রহণ করা হয় না — এটি কুরিয়ারের জবাবদিহিতার প্রমাণ। ভিডিওতে পার্সেলের লেবেলসহ শুরু থেকে শেষ পর্যন্ত দেখাতে হবে। ভিডিও WhatsApp-এ পাঠান, আমরা ২৪-৪৮ ঘণ্টায় সমাধান দিই।',
      en: 'Damage claims: a complete unboxing video (recorded while opening the parcel) is mandatory for any damage claim — it is the proof of courier responsibility. The video must show the parcel with its label from start to finish. Send it on WhatsApp and we resolve within 24-48 hours.',
      hi: 'क्षति का दावा: किसी भी क्षतिग्रस्त उत्पाद के दावे के लिए पूरा अनबॉक्सिंग वीडियो (पार्सल खोलते समय रिकॉर्डेड) अनिवार्य है — यह कूरियर ज़िम्मेदारी का प्रमाण है। वीडियो में लेबल सहित पार्सल शुरू से अंत तक दिखाना होगा। वीडियो WhatsApp पर भेजें, हम 24-48 घंटे में समाधान देते हैं।',
      ur: 'ڈمیج کلیئم: کسی بھی خراب پروڈکٹ کے دعوے کے لیے مکمل ان باکسنگ ویڈیو (پارسل کھولتے ہوئے ریکارڈ شدہ) لازمی ہے — یہ کوریئر ذمہ داری کا ثبوت ہے۔ ویڈیو میں لیبل سمیت پارسل شروع سے آخر تک دکھانا ہوگا۔ ویڈیو WhatsApp پر بھیجیں، ہم 24-48 گھنٹے میں حل دیتے ہیں۔',
    },
  },

  // ---------- WHOLESALE ----------
  {
    match: (s) =>
      hasEn(s, ['wholesale', 'bulk', 'resell', 'reseller', 'dealer', 'farm supply', 'margin']) ||
      s.includes('থোক') || s.includes('রিসেলার') || s.includes('ডিলার') || s.includes('বাল্ক') || s.includes('খামার') ||
      s.includes('थोक') || s.includes('रीसेलर') || s.includes('डीलर') || s.includes('बल्क') || s.includes('फार्म') ||
      s.includes('تھوک') || s.includes('ری سیلر') || s.includes('ڈیلر') || s.includes('بلک'),
    answer: {
      bn: 'থোক ও খামার সরবরাহ: ফিড, উপকরণ ও সরঞ্জামের জন্য খামারি ও পাইকারি রেট আছে — বড় অর্ডারে বিশেষ ছাড়। নিয়মিত খামারি ক্রেতাদের জন্য স্টক সাপোর্ট ও আগাম সরবরাহের ব্যবস্থা রয়েছে। বিস্তারিত দাম জানতে WhatsApp-এ (+91 9239030490) কথা বলুন।',
      en: 'Wholesale & farm supply: special rates on feed, inputs and equipment for farmers and bulk buyers — bigger discounts on large orders. Regular farm customers get steady stock support and advance supply arrangements. Message us on WhatsApp (+91 9239030490) for exact rates.',
      hi: 'थोक और फार्म सप्लाई: फीड, इनपुट और उपकरण पर किसानों और थोक खरीदारों के लिए विशेष रेट — बड़े ऑर्डर पर बड़ी छूट। नियमित फार्म ग्राहकों को स्टॉक सपोर्ट और अग्रिम सप्लाई की सुविधा। सटीक रेट के लिए WhatsApp (+91 9239030490) पर बात करें।',
      ur: 'تھوک اور فارم سپلائی: فیڈ، سامان اور آلات پر کسانوں اور تھوک خریداروں کے لیے خصوصی ریٹ — بڑے آرڈر پر اضافی رعایت۔ باقاعدہ فارم گاہکوں کو اسٹاک سپورٹ اور پیشگی سپلائی۔ درست ریٹ کے لیے WhatsApp (+91 9239030490) پر بات کریں۔',
    },
  },

  // ---------- STORE / TRUST ----------
  {
    match: (s) =>
      hasEn(s, ['who are you', 'about', 'arsian smart agro', 'kolkata', 'store', 'shop', 'company', 'brand', 'trust', 'genuine', 'real']) ||
      s.includes('কে আপনারা') || s.includes('ARSIAN SMART AGRO') || s.includes('কলকাতা') || s.includes('দোকান') || s.includes('আসল') ||
      s.includes('कौन हैं आप') || s.includes('ARSIAN SMART AGRO') || s.includes('कोलकाता') || s.includes('दुकान') || s.includes('असली') ||
      s.includes('آپ کون') || s.includes('ARSIAN SMART AGRO') || s.includes('کولکاتا') || s.includes('دکان') || s.includes('اصل'),
    answer: {
      bn: 'আসসালামু আলাইকুম! আমি মতিউর — ARSIAN SMART AGRO টিমের সহকারী। ARSIAN SMART AGRO কলকাতা-ভিত্তিক একটি বিশ্বস্ত স্মার্ট ফার্মিং, হাঁস-মুরগি পালন ও এগ্রিকালচার প্ল্যাটফর্ম — ফিড ও পশুখাদ্য, হাঁস-মুরগি পালনের উপকরণ, কৃষি উপকরণ, খামার সরঞ্জাম, বীজ ও চারা, কাস্টম প্যাক/ওজন এবং সারা ভারতে ডেলিভারি। মানসম্মত পণ্য ও নির্ভরযোগ্য সরবরাহই আমাদের লক্ষ্য।',
      en: 'Assalamu Alaikum! I am Matiur, assistant with the ARSIAN SMART AGRO team. ARSIAN SMART AGRO is a trusted smart farming, poultry rearing and agriculture platform based in Kolkata — feed & animal fodder, poultry rearing supplies, agro inputs, farm equipment, seeds & saplings, custom packs & weights, with delivery across India. Quality products and dependable supply are our goal.',
      hi: 'आससालामु अलैकुम! मैं मतिउर, ARSIAN SMART AGRO टीम का सहायक। ARSIAN SMART AGRO कोलकाता आधारित एक भरोसेमंद स्मार्ट फार्मिंग, पोल्ट्री और एग्रीकल्चर प्लेटफॉर्म है — फीड और पशु चारा, पोल्ट्री पालन सामग्री, कृषि इनपुट, फार्म उपकरण, बीज और पौधे, कस्टम पैक/वजन और पूरे भारत में डिलीवरी। गुणवत्तापूर्ण उत्पाद और भरोसेमंद सप्लाई हमारा लक्ष्य।',
      ur: 'السلام علیکم! میں مطیع اللہ، ARSIAN SMART AGRO ٹیم کا معاون۔ ARSIAN SMART AGRO کولکاتا میں قائم ایک مستند اسمارٹ فارمنگ، پولٹری اور ایگریکلچر پلیٹ فارم ہے — فیڈ اور چارہ، پالن کا سامان، زرعی سامان، فارم کا آلات، بیج اور پودے، کسٹم پیک/وزن اور پورے ہندوستان میں ڈیلیوری۔ معیاری مصنوعات اور قابل اعتماد سپلائی ہمارا مقصد۔',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['contact', 'phone', 'call', 'whatsapp', 'number', 'support', 'help line']) ||
      s.includes('যোগাযোগ') || s.includes('ফোন') || s.includes('হোয়াটসঅ্যাপ') || s.includes('সাপোর্ট') ||
      s.includes('संपर्क') || s.includes('फोन') || s.includes('व्हाट्सएप') || s.includes('सपोर्ट') ||
      s.includes('رابطہ') || s.includes('فون') || s.includes('واٹس ایپ') || s.includes('سپورٹ'),
    answer: {
      bn: 'যোগাযোগ: WhatsApp/কল — +91 9239030490 (অর্ডার ও সাপোর্ট)। সকাল ১০টা থেকে রাত ৯টা পর্যন্ত উত্তর দিই, ইনশাআল্লাহ। চ্যাটের "Talk to Human" বোতাম চাপলেই সরাসরি হোয়াটসঅ্যাপ খুলে যাবে।',
      en: 'Contact: WhatsApp/call +91 9239030490 (orders & support). We reply from 10 AM to 9 PM, InshaAllah. The "Talk to Human" button in this chat opens WhatsApp directly.',
      hi: 'संपर्क: WhatsApp/कॉल +91 9239030490 (ऑर्डर और सपोर्ट)। सुबह 10 बजे से रात 9 बजे तक जवाब देते हैं, इंशाअल्लाह। इस चैट का "Talk to Human" बटन सीधे WhatsApp खोल देगा।',
      ur: 'رابطہ: WhatsApp/کال +91 9239030490 (آرڈرز اور سپورٹ)۔ صبح 10 بجے سے رات 9 بجے تک جواب دیتے ہیں، ان شاء اللہ۔ اس چیٹ کا "Talk to Human" بٹن سیدھا واٹس ایپ کھول دے گا۔',
    },
  },

  // ---------- PRODUCT AVAILABILITY ----------
  {
    match: (s) =>
      hasEn(s, ['stock', 'available', 'out of', 'back in', 'restock', 'sold out']) ||
      s.includes('স্টক') || s.includes('পাওয়া যায') || s.includes('ফিরবে') ||
      s.includes('स्टॉक') || s.includes('उपलब्ध') || s.includes('वापस आएगा') ||
      s.includes('اسٹاک') || s.includes('دستیاب') || s.includes('واپس آئے'),
    answer: {
      bn: 'যে পণ্যে "স্টক শেষ" লেখা আছে, সেটি আপাতত অর্ডার করা যাবে না। সাধারণত ১-২ সপ্তাহের মধ্যে স্টকে ফিরে আসে। চাইলে হোয়াটসঅ্যাপে (+91 9239030490) জানিয়ে রাখুন — ফিরলেই আমরা জানিয়ে দেব, ইনশাআল্লাহ।',
      en: 'Products marked "Out of Stock" cannot be ordered right now. They usually return within 1-2 weeks. Message us on WhatsApp (+91 9239030490) to be notified the moment they are back, InshaAllah.',
      hi: 'जिन प्रोडक्ट पर "स्टॉक खत्म" लिखा है, वे अभी ऑर्डर नहीं हो सकते। आमतौर पर 1-2 हफ़्ते में वापस आ जाते हैं। WhatsApp (+91 9239030490) पर बता दें — वापस आते ही सूचित कर देंगे, इंशाअल्लाह।',
      ur: 'جن پروڈکٹس پر "اسٹاک ختم" لکھا ہے وہ ابھی آرڈر نہیں ہو سکتیں۔ عام طور پر 1-2 ہفتوں میں واپس آ جاتی ہیں۔ WhatsApp (+91 9239030490) پر بتا دیں — واپس آتے ہی خبر کر دیں گے، ان شاء اللہ۔',
    },
  },

  // ---------- SOCIAL / GREETINGS / MANNERS ----------
  {
    match: (s) =>
      hasEn(s, ['salam', 'assalam', 'hello', 'hi', 'hey', 'good morning', 'good evening', 'namaste']) ||
      s.includes('আসসালামু') || s.includes('সালাম') || s.includes('হ্যালো') || s.includes('কেমন আছেন') ||
      s.includes('नमस्ते') || s.includes('हैलो') || s.includes('कैसे हैं') || s.includes('सलाम') ||
      s.includes('سلام') || s.includes('ہیلو') || s.includes('کیسے ہیں'),
    answer: {
      bn: 'ওয়া আলাইকুমুস সালাম! আমি মতিউর — ARSIAN SMART AGRO টিমের সহকারী। আপনি কেমন আছেন? ফিড, হাঁস-মুরগি পালন, কৃষি পণ্য, প্যাক সাইজ, ডেলিভারি বা পেমেন্ট — যেকোনো বিষয়ে খুশি মনে জিজ্ঞেস করুন।',
      en: 'Wa Alaikumus Salam! I am Matiur, assistant with the ARSIAN SMART AGRO team. How are you today? Ask me anything about feed, poultry rearing, agro products, pack sizes, delivery or payments.',
      hi: 'वा अलैकुमुस सलाम! मैं मतिउर, ARSIAN SMART AGRO टीम का सहायक। आप कैसे हैं? फीड, पोल्ट्री पालन, एग्रो उत्पाद, पैक साइज़, डिलीवरी या भुगतान — कुछ भी पूछिए।',
      ur: 'وعلیکم السلام! میں مطیع اللہ، ARSIAN SMART AGRO ٹیم کا معاون۔ آپ کیسے ہیں؟ فیڈ، پولٹری پالن، ایگرو مصنوعات، پیک سائز، ڈیلیوری یا ادائیگی — کچھ بھی پوچھیں۔',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['thank', 'shukran', 'jazak', 'thanks', 'great', 'nice', 'good job']) ||
      s.includes('ধন্যবাদ') || s.includes('জাযাক') || s.includes('ভালো লেগেছে') ||
      s.includes('धन्यवाद') || s.includes('शुक्रिया') || s.includes('जजाक') || s.includes('अच्छा लगा') ||
      s.includes('شکریہ') || s.includes('جزاک') || s.includes('پسند آیا'),
    answer: {
      bn: 'ওয়া জাযাকুমুল্লাহু খাইরান! আমি মতিউর — ARSIAN SMART AGRO টিমের সহকারী। আমাদের দোয়া ও সাপোর্টের জন্য সবসময় পাশে থাকুন। আবার কিছু জানতে চাইলে বলবেন!',
      en: 'Wa Jazakumullahu Khairan! I am Matiur, assistant with the ARSIAN SMART AGRO team. Thank you for your kind words. Keep us in your duas — and ask me anytime you need help!',
      hi: 'वा जज़ाकुमुल्लाहु खैरन! मैं मतिउर, ARSIAN SMART AGRO टीम का सहायक। आपके प्यारे शब्दों के लिए शुक्रिया। हमें दुआओं में याद रखें — मदद चाहिए तो कभी भी पूछें!',
      ur: 'وجزا کم اللہ خیرا! میں مطیع اللہ، ARSIAN SMART AGRO ٹیم کا معاون۔ آپ کے پیارے الفاظ کا شکریہ۔ دعاؤں میں یاد رکھیے — مدد چاہیے تو کبھی بھی پوچھیے!',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['bye', 'goodbye', 'see you', 'allah hafiz', 'khoda hafiz']) ||
      s.includes('বিদায়') || s.includes('আল্লাহ হাফেজ') || s.includes('খোদা হাফেজ') ||
      s.includes('अलविदा') || s.includes('अल्लाह हाफ़िज़') || s.includes('ख़ुदा हाफ़िज़') ||
      s.includes('خدا حافظ') || s.includes('اللہ حافظ') || s.includes('الوداع'),
    answer: {
      bn: 'আল্লাহ হাফেজ! আমি মতিউর — ARSIAN SMART AGRO টিমের সহকারী। যেকোনো সময় প্রয়োজন হলে ফিরে আসবেন, আমরা সবসময় পাশে আছি। শুভকামনা ও দোয়া রইল।',
      en: 'Allah Hafiz! I am Matiur, assistant with the ARSIAN SMART AGRO team. Come back anytime you need anything — we are always here for you. Best wishes and duas!',
      hi: 'अल्लाह हाफ़िज़! मैं मतिउर, ARSIAN SMART AGRO टीम का सहायक। कभी भी ज़रूरत हो तो लौट आइए — हम हमेशा आपके साथ हैं। शुभकामनाएँ और दुआएँ!',
      ur: 'اللہ حافظ! میں مطیع اللہ، ARSIAN SMART AGRO ٹیم کا معاون۔ جب بھی ضرورت ہو واپس آئیں — ہم ہمیشہ آپ کے ساتھ ہیں۔ نیک تمنائیں اور دعائیں!',
    },
  },

  // ---------- ORDER PROCESS ----------
  {
    match: (s) =>
      hasEn(s, ['how to order', 'order process', 'place an order', 'buy', 'purchase']) ||
      s.includes('অর্ডার করব') || s.includes('কীভাবে অর্ডার') || s.includes('কিনব') ||
      s.includes('ऑर्डर कैसे') || s.includes('कैसे ऑर्डर') || s.includes('खरीदूँ') ||
      s.includes('آرڈر کیسے') || s.includes('کیسے آرڈر') || s.includes('خریدوں'),
    answer: {
      bn: 'অর্ডার করার ধাপ: ১) পছন্দের পণ্যে "Order Now" চাপুন। ২) প্যাক সাইজ/ওজন বেছে নিন (চাইলে বিশেষ নির্দেশাবলীতে নিজের পরিমাণ ও ব্যাচ লিখুন)। ৩) নাম, ফোন ও ঠিকানা দিন — রাজ্য বেছে নিলে শিপিং চার্জ নিজেই দেখাবে। ৪) COD বা প্রিপেইড বেছে নিন। ৫) "Confirm Order" — ব্যস! Order ID ও PDF ইনভয়েস সঙ্গে সঙ্গে পেয়ে যাবেন।',
      en: 'How to order: 1) Tap "Order Now" on any product. 2) Pick your pack size/weight (or write your quantity and batch in the Special instructions box). 3) Enter your name, phone and address — shipping auto-calculates by state. 4) Choose COD or Prepaid. 5) Confirm Order — done! You instantly get an Order ID and can download the PDF invoice.',
      hi: 'ऑर्डर कैसे करें: 1) किसी प्रोडक्ट पर "Order Now" दबाएँ। 2) पैक साइज़/वजन चुनें (या विशेष निर्देश में अपनी मात्रा और बैच लिखें)। 3) नाम, फोन और पता भरें — राज्य चुनते ही शिपिंग दिख जाएगी। 4) COD या प्रीपेड चुनें। 5) "Confirm Order" — तैयार! Order ID और PDF इनवॉइस तुरंत मिल जाएगा।',
      ur: 'آرڈر کیسے کریں: 1) کسی پروڈکٹ پر "Order Now" دبائیں۔ 2) پیک سائز/وزن چنیں (یا خصوصی ہدایات میں اپنی مقدار اور بیچ لکھیں)۔ 3) نام، فون اور پتہ بھریں — ریاست چنتے ہی شپنگ دکھ جائے گی۔ 4) COD یا پری پیڈ چنیں۔ 5) "Confirm Order" — مکمل! Order ID اور PDF انوائس فوراً مل جائے گی۔',
    },
  },
  {
    match: (s) =>
      hasEn(s, ['cart', 'add to cart', 'wishlist', 'favorite', 'favourite', 'heart']) ||
      s.includes('কার্ট') || s.includes('পছন্দ') || s.includes('হার্ট') || s.includes('উইশলিস্ট') ||
      s.includes('कार्ट') || s.includes('पसंदीदा') || s.includes('हार्ट') || s.includes('विशलिस्ट') ||
      s.includes('کارٹ') || s.includes('پسندیدہ') || s.includes('ہارٹ') || s.includes('وش لسٹ'),
    answer: {
      bn: 'প্রতিটি পণ্যে "+" বোতামে চাপলে কার্টে যোগ হবে; হেডারের কার্ট আইকনে কাউন্টার দেখা যায়। একসাথে সব পণ্য এক অর্ডারে চেকআউট করা যায়। হেডারের হার্ট আইকনে পছন্দের তালিকা — যেকোনো পণ্যের হার্ট চিহ্নে চাপ দিয়ে সেভ করে রাখুন, পরে সহজে অর্ডার করুন।',
      en: 'Tap the "+" on any product to add it to your cart; the cart icon in the header shows a live counter. You can check out with all items in one combined order. The heart icon in the header opens your favorites — tap the heart on any product to save it and order easily later.',
      hi: 'किसी प्रोडक्ट के "+" पर टैप करें और कार्ट में जुड़ जाएगा; हेडर के कार्ट आइकन पर काउंटर दिखता है। सारे आइटम एक ही ऑर्डर में चेकआउट कर सकते हैं। हेडर के हार्ट आइकन से पसंदीदा सूची — किसी भी प्रोडक्ट पर हार्ट दबाकर सेव करें, बाद में आसानी से ऑर्डर करें।',
      ur: 'کسی پروڈکٹ کے "+" پر ٹیپ کریں تو کارٹ میں شامل ہو جائے گا؛ ہیڈر کے کارٹ آئیکن پر کاؤنٹر دکھتا ہے۔ تمام آئٹمز ایک ہی آرڈر میں چیک آؤٹ کر سکتے ہیں۔ ہیڈر کے ہارٹ آئیکن سے پسندیدہ فہرست — کسی بھی پروڈکٹ پر ہارٹ دبا کر محفوظ کریں، بعد میں آسانی سے آرڈر کریں۔',
    },
  },

  // ---------- FALLBACK ----------
];

const FALLBACK: Answer = {
  bn: 'দুঃখিত, আমি মতিউর — ARSIAN SMART AGRO টিমের সহকারী। এই প্রশ্নের নিখুঁত উত্তর এখন আমার জানা নেই। আমাদের টিম হোয়াটসঅ্যাপে (+91 9239030490) সবসময় পাশে আছে — সেখানে জিজ্ঞেস করলে সাথে সাথে উত্তর পাবেন, ইনশাআল্লাহ।',
  en: "Sorry, I'm Matiur, assistant with the ARSIAN SMART AGRO team. I don't have a precise answer for that right now. Our team is always available on WhatsApp (+91 9239030490) — ask there and you'll get a quick reply, InshaAllah.",
  hi: 'क्षमा करें, मैं मतिउर, ARSIAN SMART AGRO टीम का सहायक। इस प्रश्न का सटीक उत्तर अभी मेरे पास नहीं। हमारी टीम WhatsApp (+91 9239030490) पर हमेशा उपलब्ध है — वहाँ पूछें, तुरंत जवाब मिलेगा, इंशाअल्लाह।',
  ur: 'معذرت، میں مطیع اللہ، ARSIAN SMART AGRO ٹیم کا معاون۔ اس سوال کا درست جواب ابھی میرے پاس نہیں۔ ہماری ٹیم WhatsApp (+91 9239030490) پر ہمیشہ دستیاب ہے — وہاں پوچھیں، فوراً جواب ملے گا، ان شاء اللہ۔',
};

export function answerQuery(
  query: string,
  adminFaqAnswer?: string,
  _options?: { products?: ProductInfo[]; lastProduct?: string | null },
): string {
  const lang = detectLang(query);
  if (adminFaqAnswer) return adminFaqAnswer;
  const s = query.toLowerCase();
  for (const intent of INTENTS) {
    if (intent.match(s)) return intent.answer[lang];
  }
  return FALLBACK[lang];
}
