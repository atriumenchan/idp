// Marketing copy — agent test build. Prices at checkout come from lib/pricing.ts.

export const LANGUAGES = [
  { code: "en", name: "English", title: "International Driving Permit", name_: "Name", dob: "Date of birth", number: "Licence number", cls: "Class", expiry: "Expiry" },
  { code: "es", name: "Spanish", title: "Permiso Internacional de Conducir", name_: "Nombre", dob: "Fecha de nacimiento", number: "Número de permiso", cls: "Clase", expiry: "Caducidad" },
  { code: "fr", name: "French", title: "Permis de conduire international", name_: "Nom", dob: "Date de naissance", number: "Numéro de permis", cls: "Catégorie", expiry: "Date d’expiration" },
  { code: "de", name: "German", title: "Internationaler Führerschein", name_: "Name", dob: "Geburtsdatum", number: "Führerscheinnummer", cls: "Klasse", expiry: "Gültig bis" },
  { code: "pt", name: "Portuguese", title: "Permissão Internacional para Conduzir", name_: "Nome", dob: "Data de nascimento", number: "Número da carta", cls: "Categoria", expiry: "Validade" },
  { code: "it", name: "Italian", title: "Patente di guida internazionale", name_: "Nome", dob: "Data di nascita", number: "Numero di patente", cls: "Categoria", expiry: "Scadenza" },
  { code: "ru", name: "Russian", title: "Международное водительское удостоверение", name_: "Имя", dob: "Дата рождения", number: "Номер удостоверения", cls: "Категория", expiry: "Срок действия" },
  { code: "ar", name: "Arabic", title: "رخصة القيادة الدولية", name_: "الاسم", dob: "تاريخ الميلاد", number: "رقم الرخصة", cls: "الفئة", expiry: "تاريخ الانتهاء" },
  { code: "zh", name: "Chinese", title: "国际驾驶执照", name_: "姓名", dob: "出生日期", number: "驾驶证号", cls: "准驾车型", expiry: "有效期限" },
  { code: "ja", name: "Japanese", title: "国際運転免許証", name_: "氏名", dob: "生年月日", number: "免許証番号", cls: "免許の種類", expiry: "有効期限" },
  { code: "hi", name: "Hindi", title: "अंतर्राष्ट्रीय ड्राइविंग परमिट", name_: "नाम", dob: "जन्म तिथि", number: "लाइसेंस संख्या", cls: "श्रेणी", expiry: "समाप्ति तिथि" },
  { code: "ko", name: "Korean", title: "국제운전면허증", name_: "성명", dob: "생년월일", number: "면허 번호", cls: "면허 종류", expiry: "유효기간" },
] as const;

export const PLANS = [
  {
    id: "print",
    delivery: "print_digital",
    kind: "Print + Digital",
    name: "Print + Digital IDP",
    items: [
      "Booklet and card shipped to your address",
      "Free shipping",
      "Instant digital IDP by email",
      "Replaces lost IDPs — free of charge",
      "Recognised by major rental brands",
    ],
  },
  {
    id: "digital",
    delivery: "digital",
    kind: "Digital + Free Print",
    name: "Digital IDP",
    items: [
      "Instant digital IDP by email",
      "Replaces lost IDPs — free of charge",
      "Recognised by major rental brands",
      "Valid for 12 months",
      "No shipping address required",
    ],
  },
] as const;

export const STEPS = [
  { title: "Request your IDP in minutes", text: "Complete the short online form with your licence details." },
  { title: "Upload your licence & ID photo", text: "Add the front, the back, and a portrait. JPG, PNG, or PDF, up to 8MB each." },
  { title: "Access your digital permit", text: "Receive your digital International Driving Permit by email. Add print copy for booklet and card." },
];

export const FACTS = [
  ["120+ countries", "Overcome the language barrier. Valid in countries worldwide."],
  ["2+ million customers", "Verified and trusted by travelers."],
  ["ISO/IEC compliant", "Version 2001 IDP format."],
  ["3 min applications", "Fast online IDP request."],
  ["24/7 support", "Customer support around the clock."],
  ["Same-day delivery", "Digital IDP sent in about 8 minutes."],
];

export const SERVICE = [
  { title: "Cross-border journey", text: "Access reliable driving data for routes worldwide." },
  { title: "World Driving Index", text: "Browse driving information to plan your trip." },
  { title: "What's included", text: "Digital permit, 12 languages, 12 month validity, verified identity, instant processing, 24/7 support, 3-year IDP database access." },
  { title: "Travel safely", text: "256-bit SSL encryption and fraud detection for secure checkout." },
];

export const IDP_INCLUDED = [
  "Digital IDP",
  "Valid for 12 months",
  "Globally accepted",
  "12 languages",
  "Verified & authentic",
  "Instant processing",
  "24/7 customer support",
  "3-year IDP database access",
];

export const BEFORE_PAY = [
  { title: "95% of destinations", text: "An IDP is recommended for most international trips." },
  { title: "REAL ID ready", text: "Your digital IDP from home — anytime and from anywhere." },
  { title: "Money-back guarantee", text: "Before the digital file is downloaded, or within 14 days if not downloaded." },
  { title: "Secure checkout", text: "SSL encryption and fraud detection on every order." },
];

export const FAQS = [
  ["What is an International Driving Permit (IDP)?", "An International Driving Permit is a travel document that presents your domestic driving licence in 12 languages. It is valid in 120+ countries when presented with your original licence."],
  ["Can I drive a motorbike with an IDP?", "Yes, if your domestic licence includes motorcycle privileges, your IDP reflects the same categories."],
  ["Can I use my IDP in the country where my domestic driving licence was issued?", "No. An IDP is intended for use abroad, not in your home country."],
  ["Who can apply for an IDP?", "Anyone who holds a valid domestic driving licence that has not expired."],
  ["What is included in the IDP?", "Digital IDP, 12 month validity, 12 languages, optional print booklet and card."],
  ["How fast will I receive my IDP?", "Digital IDPs are typically sent within minutes of confirmed payment."],
  ["Is an IDP a replacement for my domestic licence?", "No. You must carry both your valid domestic licence and your IDP when driving abroad."],
  ["How long is an IDP valid for?", "Your IDP is valid for 12 months from the date of issue."],
  ["What is your refund policy?", "A refund is available before the digital IDP is downloaded, or within 14 days of payment if it has not been downloaded."],
  ["How do I check an order?", "Open Check an order and enter the order id plus the email used on the application."],
  ["Is my original domestic driving licence still required?", "Yes. Always carry your valid domestic licence together with your IDP."],
  ["Can rental companies accept my IDP?", "Major international rental brands recognise IDPs when presented with your original licence."],
  ["How do I reach you?", "Use the contact form or email support. 24/7 customer support for applicants."],
] as const;

export const TESTIMONIALS = [
  ["Samantha · US", "Mexico", "I got my International Driving Permit in 8 minutes and avoided any issues renting a car."],
  ["James · UK", "France", "Digital IDP let me drive in France immediately. Rental pickup was seamless."],
  ["Yuki · Japan", "Canada", "Quick application, clear instructions, and my print IDP arrived within days."],
] as const;

export const LEGAL: Record<string, { title: string; blocks: [string | null, string][] }> = {
  privacy: {
    title: "Privacy",
    blocks: [
      [null, "This page describes what International Driving Bureau stores when you use the site."],
      ["What we collect", "If you apply, we store your email, licence details, destination country, and uploaded files (licence front, licence back, and portrait). If you choose print + digital, we store your shipping address. Payment cards are handled by Stripe."],
      ["Why", "We use those details to issue your IDP, take payment, email the digital permit, and ship print copies when ordered."],
      ["Where files live", "Uploads and generated PDFs are stored in private storage. Downloads use short-lived links."],
      ["Cookies and local storage", "The currency menu stores your choice in local storage. Operator sign-in uses an httpOnly session cookie."],
      ["How long", "Digital IDP access follows the plan you choose. You can request deletion through the contact form."],
    ],
  },
  terms: {
    title: "Terms",
    blocks: [
      [null, "By placing an order you request an International Driving Permit based on the licence details you submit. You confirm the licence is yours and the details are accurate."],
      [null, "You are responsible for carrying your valid domestic licence with your IDP abroad."],
      [null, "Prices are shown before payment and charged by Stripe in the currency on your order."],
      [null, "Refunds follow the refund page. Shipping follows the shipping page."],
    ],
  },
  refund: {
    title: "Refunds",
    blocks: [
      [null, "You can ask for a refund before the digital IDP is downloaded, and within 14 days of the order date if it has not been downloaded."],
      [null, "If you ordered a print copy, a refund is unavailable after the order is marked shipped."],
      [null, "Resending the digital IDP while the order is active is free."],
    ],
  },
  shipping: {
    title: "Shipping",
    blocks: [
      [null, "Digital IDPs are emailed after payment is confirmed."],
      [null, "Print + digital orders are posted to the address on your order. Delivery times vary by destination."],
      [null, "Printed orders can be refunded only before they are marked shipped if the digital file has not been downloaded."],
    ],
  },
  "legal-disclaimer": {
    title: "Legal disclaimer",
    blocks: [
      [null, "International Driving Bureau facilitates online applications for International Driving Permits for travelers."],
      [null, "You must present a valid domestic driving licence together with your IDP when driving abroad."],
      [null, "Rules vary by destination. Confirm requirements before you travel."],
    ],
  },
};