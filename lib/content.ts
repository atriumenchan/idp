// Marketing copy for the public site. Prices charged at checkout come from lib/pricing.ts.

export const LANGUAGES = [
  { code: "en", name: "English", title: "Driving licence translation", name_: "Name", dob: "Date of birth", number: "Licence number", cls: "Class", expiry: "Expiry" },
  { code: "es", name: "Spanish", title: "Traducción del permiso de conducir", name_: "Nombre", dob: "Fecha de nacimiento", number: "Número de permiso", cls: "Clase", expiry: "Caducidad" },
  { code: "fr", name: "French", title: "Traduction du permis de conduire", name_: "Nom", dob: "Date de naissance", number: "Numéro de permis", cls: "Catégorie", expiry: "Date d’expiration" },
  { code: "de", name: "German", title: "Übersetzung des Führerscheins", name_: "Name", dob: "Geburtsdatum", number: "Führerscheinnummer", cls: "Klasse", expiry: "Gültig bis" },
  { code: "pt", name: "Portuguese", title: "Tradução da carta de condução", name_: "Nome", dob: "Data de nascimento", number: "Número da carta", cls: "Categoria", expiry: "Validade" },
  { code: "it", name: "Italian", title: "Traduzione della patente di guida", name_: "Nome", dob: "Data di nascita", number: "Numero di patente", cls: "Categoria", expiry: "Scadenza" },
  { code: "ru", name: "Russian", title: "Перевод водительского удостоверения", name_: "Имя", dob: "Дата рождения", number: "Номер удостоверения", cls: "Категория", expiry: "Срок действия" },
  { code: "ar", name: "Arabic", title: "ترجمة رخصة القيادة", name_: "الاسم", dob: "تاريخ الميلاد", number: "رقم الرخصة", cls: "الفئة", expiry: "تاريخ الانتهاء" },
  { code: "zh", name: "Chinese", title: "驾驶证翻译件", name_: "姓名", dob: "出生日期", number: "驾驶证号", cls: "准驾车型", expiry: "有效期限" },
  { code: "ja", name: "Japanese", title: "運転免許証の翻訳", name_: "氏名", dob: "生年月日", number: "免許証番号", cls: "免許の種類", expiry: "有効期限" },
  { code: "hi", name: "Hindi", title: "ड्राइविंग लाइसेंस का अनुवाद", name_: "नाम", dob: "जन्म तिथि", number: "लाइसेंस संख्या", cls: "श्रेणी", expiry: "समाप्ति तिथि" },
  { code: "ko", name: "Korean", title: "운전면허증 번역문", name_: "성명", dob: "생년월일", number: "면허 번호", cls: "면허 종류", expiry: "유효기간" },
] as const;

export const PLANS = [
  {
    id: "print",
    delivery: "print_digital",
    kind: "File and card",
    name: "Print + digital",
    items: [
      "Digital PDF and a printed card posted to your address",
      "The same details in 12 languages",
      "Free resend of the digital file while the order is active",
      "Shipping status updated on the order after it is marked shipped",
    ],
  },
  {
    id: "digital",
    delivery: "digital",
    kind: "File only",
    name: "Digital copy",
    items: [
      "Digital PDF after payment is confirmed",
      "The same details in 12 languages",
      "Free resend of the digital file while the order is active",
      "No shipping address required",
    ],
  },
] as const;

export const STEPS = [
  { title: "Enter your licence details", text: "Use the name, dates, class, and number exactly as they appear on the valid licence you already hold." },
  { title: "Upload the documents", text: "Add the front, the back, and a portrait. JPG, PNG, or PDF, up to 8MB each." },
  { title: "Receive the translation", text: "Choose a digital file, or a digital file and a printed card. We email the PDF after payment is confirmed." },
];

export const FACTS = [
  ["About 2 minutes", "to apply. Name, licence details, and three files."],
  ["Digital file", "after payment is confirmed: we generate the PDF and email a download link."],
  ["Printed card", "optional, posted to the address on your order."],
  ["Free resend", "of the digital file while the order is active."],
];

export const SERVICE = [
  { title: "Twelve languages", text: "The same details, set out so someone who does not read the original language can follow them." },
  { title: "Your licence stays with you", text: "Carry the original valid licence. The translation is a reading aid. It does not replace the card in your wallet." },
  { title: "1, 2, or 3 years on file", text: "You choose how long we keep the digital file available. That period does not change the expiry printed on your licence." },
  { title: "Free resend", text: "While the order is active, we email the digital file again at no charge." },
];

export const BEFORE_PAY = [
  { title: "Refund rule", text: "A refund is available before the file is downloaded, or within 14 days of payment if it has not been downloaded." },
  { title: "Printed orders", text: "A printed order can be refunded before the card is marked shipped, if the file has not been downloaded." },
  { title: "Free resend", text: "Lost the email? While the order is active, another copy of the digital file is free." },
  { title: "Private files", text: "Uploads stay in private storage and open only through a signed link." },
];

export const FAQS = [
  ["What does the Bureau actually prepare?", "A multilingual translation of the details on your valid driving licence, so someone who does not read that language can see your name, dates, class, and licence number. You receive a digital PDF. A printed card is optional."],
  ["Is this an official driving document?", "No. An International Driving Permit is a different document, issued by an authorised body in the country that issued your licence. International Driving Bureau does not issue that document, is not a government office, and is not an automobile club. The translation does not give you the right to drive."],
  ["Do I still need my original licence?", "Yes. Keep the valid licence with you. The translation is meant to be read alongside it. It does not extend the expiry date and it does not replace the licence."],
  ["Who can apply?", "Someone who holds a driving licence that has not expired. If the licence is already expired, we stop the application. We do not issue a new licence."],
  ["What files do you need?", "A photo or scan of the front, the back, and a portrait photo. JPG, PNG, or PDF, up to 8MB each."],
  ["How long does the digital file take?", "The PDF is generated after the payment provider confirms the payment, then emailed. You can also open the order with the email address and order id."],
  ["What does the printed card include?", "The same translation, prepared as a card and posted to the address you enter. This site does not promise a delivery day. When an operator marks the order shipped, the status updates on the order page."],
  ["What does 1, 2, or 3 years mean?", "It is how long we keep the digital translation available to you. It is not a new expiry date for your licence, and it is not a period of permission to drive."],
  ["Will a particular country or rental desk accept it?", "We do not know, and we do not claim that they will. Rules are set by the place you visit and by the company you deal with. Use the country checker for the official-document note, then confirm the requirement yourself. Nothing on this site says the translation is valid in a list of countries."],
  ["Can you send the file again?", "Yes. While the order is active, a resend of the digital file is free."],
  ["What is the refund rule?", "A refund is available before the file is downloaded, or within 14 days of payment if it has not been downloaded. A printed order can be refunded before the card is marked shipped. The refund page has the full rule."],
  ["How do I check an order?", "Open Check an order and enter the order id plus the email used on the application. The status is shown only when both match."],
  ["How do I reach you?", "Use the contact form. We reply by email. There is no phone line and no live chat on this site."],
] as const;

export const LEGAL: Record<string, { title: string; blocks: [string | null, string][] }> = {
  privacy: {
    title: "Privacy",
    blocks: [
      [null, "This page describes what International Driving Bureau stores when you use the site."],
      ["What we collect", "If you apply, we store your email, the licence details you type, the country you are visiting, and the files you upload (licence front, licence back, and a portrait photo). If you choose a printed card, we store the shipping address. Payment card numbers are handled by Stripe, not stored on this server."],
      ["Why", "We use those details to prepare the translation, take payment, email the file, and, if you asked for a printed card, to post it. Messages sent through the contact form are emailed to the operator."],
      ["Where files live", "Uploads and generated PDFs are stored in a private bucket (Cloudflare R2) when that service is configured. Otherwise they stay on the server that runs this app. Downloads use short-lived links."],
      ["Cookies and local storage", "The currency menu stores your choice in local storage. The operator sign-in uses an httpOnly session cookie. The cookie notice stores a dismissal flag in local storage."],
      ["How long", "The digital file stays available for the 1, 2, or 3 years you choose. You can ask us to delete an order by writing through the contact form."],
    ],
  },
  terms: {
    title: "Terms",
    blocks: [
      [null, "International Driving Bureau is a private service. By placing an order you ask us to prepare a multilingual translation of the driving licence details you submit. You confirm that the licence is yours and that the details are accurate."],
      [null, "You are responsible for checking the rules at your destination."],
      [null, "Prices are shown before you pay and charged by Stripe in the currency stored on the order. The access period you choose is how long we keep the digital file available. It does not change the expiry date on your licence."],
      [null, "Refunds follow the refund page. Shipping follows the shipping page."],
    ],
  },
  refund: {
    title: "Refunds",
    blocks: [
      [null, "You can ask for a refund before the translation file is downloaded, and within 14 days of the order date if it has not been downloaded. Once the file has been downloaded, it is not refunded."],
      [null, "If you ordered a printed card, a refund is also unavailable after the order is marked shipped."],
      [null, "Resending the digital file while the order is active is free and is not a refund. Write through the contact form, or the operator can refund the Stripe payment from the order screen when the rule above is met."],
    ],
  },
  shipping: {
    title: "Shipping",
    blocks: [
      [null, "Digital files are not shipped. A download link is emailed after payment is confirmed, and the same file is available from the order page."],
      [null, "If you choose print + digital, we store the address you enter so a printed card of the same translation can be posted. This site does not promise a delivery day or name a carrier. The order status changes to shipped when the operator marks it sent."],
      [null, "A printed order can be refunded only before it is marked shipped, and only if the digital file has not been downloaded and the 14-day window is still open."],
    ],
  },
  "legal-disclaimer": {
    title: "Legal disclaimer",
    blocks: [
      [null, "International Driving Bureau is a private translation service. It is not a government authority, embassy, consulate, or licensing authority, and it is not an automobile club."],
      [null, "An International Driving Permit is an official document. Where a destination asks for one, it is issued by an authorised body in the country that issued your driving licence. This website does not issue that document."],
      [null, "Nothing on this site promises that another person or organisation must accept the translation."],
    ],
  },
};
