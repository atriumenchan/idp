# Content source of truth

Wording below is the business copy. Visual layout may change. Facts, prices, and legal meaning may not.

Product: a private multilingual translation of a valid domestic driving licence (digital PDF, optional printed card). It is not an International Driving Permit, is not government-issued, and does not grant driving rights. Do not describe the product with “permit”, “IDP”, or “IDD” except when explaining the official document.

## Identity

- Public name: International Driving Bureau
- Short mark: IDB
- Description: A multilingual translation of your valid driving licence, prepared so other people can read your details while you are abroad.
- Footer notice (homepage only): This is a translation of your existing driving licence. It is not an International Driving Permit, is not issued by any government, and does not give you the right to drive. Check your destination's requirements.

## Navigation

How it works · Pricing · Country checker · FAQs · Contact · Check an order · Get started

## Homepage

Kicker: International driving documentation

Headline: Get your international driving documentation.

Support: Your licence, set out for the trip. Apply now, or check a destination first.

Actions: Apply now · Check eligibility

Form: Where was your licence issued? · Where are you going? · Apply now · About 2 minutes to complete the form. · Error: Choose both countries from the list.

Points: About 2 minutes to apply · Digital file after payment · Optional printed card · Free resend while the order is active

Benefits:

- Short application — Name, licence details, and three files. Most people finish in about two minutes.
- Twelve languages — The same details, set out so someone who does not read the original language can follow them.
- Digital file — After payment is confirmed, we generate the PDF and email a download link.
- Free resend — While the order is active, we email the digital file again at no charge.

How it works: Three steps. Then the file. Link: Read the full steps

1. Enter your licence details — Use the name, dates, class, and number exactly as they appear on the valid licence you already hold.
2. Upload the documents — Add the front, the back, and a portrait. JPG, PNG, or PDF, up to 8MB each.
3. Receive the translation — Choose a digital file, or a digital file and a printed card. We email the PDF after payment is confirmed.

The service: International travel made simple.

- Twelve languages — The same details are set out in English, Spanish, French, German, Portuguese, Italian, Russian, Arabic, Chinese, Japanese, Hindi, and Korean.
- Your licence stays with you — Carry the original valid licence. The translation is a reading aid. It does not replace the card in your wallet.
- 1, 2, or 3 years on file — You choose how long we keep the digital file available. That period does not change the expiry printed on your licence.
- Free resend — While the order is active, we email the digital file again at no charge.

Languages on the file: English, Spanish, French, German, Portuguese, Italian, Russian, Arabic, Chinese, Japanese, Hindi, Korean.

Before you pay: Travel with the facts in writing.

- Refund rule — A refund is available before the file is downloaded, or within 14 days of payment if it has not been downloaded.
- Printed orders — A printed order can be refunded before the card is marked shipped, if the file has not been downloaded.
- Free resend — Lost the email? While the order is active, another copy of the digital file is free.
- Private files — Uploads stay in private storage and open only through a signed link.

Pricing: Print + digital, or digital only.

Choose 1, 2, or 3 years. That is how long the digital file stays available. It does not change the expiry on your licence.

Year note: The year you pick is how long the digital file stays available. It does not change the expiry on your licence. Amounts other than USD use the fixed rate table on this site. The server calculates what you pay.

USD (server is source of truth):

| | 1 year | 2 years | 3 years |
| Digital copy | $49 | $55 | $59 |
| Print + digital | $69 | $75 | $79 |

Print + digital points: Digital PDF and a printed card posted to your address · The same details in 12 languages · Free resend of the digital file while the order is active · Shipping status updated on the order after it is marked shipped

Digital points: Digital PDF after payment is confirmed · The same details in 12 languages · Free resend of the digital file while the order is active · No shipping address required

Button: Continue with this package

What you receive: A file, and a card if you ask for one.

The PDF lists the name, dates, class, and licence number you enter. English, French, and Spanish sit on the particulars page. Each other language has its own page. A printed card carries the same translation to the address on the order.

Specimen label: Driving licence translation

- Name — As printed on your licence
- Date of birth — As printed on your licence
- Number — Copied, not issued by us
- Class — Copied from the original
- Expiry — The date already on the licence

Destinations: Check a country before you apply.

These notes are not a statement that the translation is accepted there. Each record still needs an official source. Where a destination asks for an official document, that document comes from an authorised issuer in the country that issued your licence.

Popular rows are marked Not verified.

Already travelling: Apply from wherever you are.

The digital file is emailed after payment is confirmed. A printed card is posted only to the address you enter, and this site does not promise a delivery day.

FAQs: Questions before you pay. Link: All questions

Closing: Ready for your next journey?

Get the licence details translated before you travel, and confirm what the destination asks for.

CTA: Start my application

## FAQs

Full questions and answers live in `lib/copy.ts` (`FAQS`). Do not rewrite them. Topics: what the Bureau prepares, not an official document, original licence still required, who can apply, files, timing, printed card, what 1/2/3 years means, no acceptance claims, resend, refund, order lookup, contact.

Sample stories in `SAMPLE_STORIES` are demonstrations, not reviews. Do not present them as customer testimonials.

## Footer

Service: How it works, Country checker, Pricing, Begin application, Questions, Check an order

Company: Contact, Privacy, Terms, Refund policy, Shipping policy, Legal disclaimer

## Routes

- `/` home
- `/how-it-works` `/pricing` `/countries` `/faq` `/contact` `/apply`
- `/order/lookup` `/order/[id]`
- `/terms` `/privacy` `/refund` `/shipping` `/legal-disclaimer`
- `/admin` `/admin/login` `/admin/orders/[id]`

## Behaviour that must keep working

- Eligibility form posts to `/apply?licenceCountry=&destination=`
- Pricing links `/apply?delivery=&years=`
- Apply wizard, uploads, Zod validation, Stripe checkout, webhook, order lookup by id + email, signed file URLs, Resend email, Prisma/Postgres, R2
- APIs: `/api/orders`, `/api/orders/[id]`, `/api/orders/lookup`, `/api/orders/[id]/download`, `/api/upload`, `/api/checkout`, `/api/webhooks/stripe`, `/api/contact`, `/api/files/local`, admin login/logout/export/orders
- Prices are computed on the server. Session key for the draft remains `halden-order`.
