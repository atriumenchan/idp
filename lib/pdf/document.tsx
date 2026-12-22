import { Document, Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { PDF_LANGUAGES, PDF_PRODUCT } from "@/lib/pdf/labels";

export type TranslationPdfData = {
  fullName: string;
  dob: string;
  licenceCountry: string;
  licenceNumber: string;
  licenceClass: string;
  issueDate: string;
  expiryDate: string;
  validityYears: number;
  preparedOn: string;
  reference?: string;
  fonts: Set<string>;
  portrait?: Buffer;
  portraitFormat?: "jpg" | "png";
};

const A5 = { width: 419.53, height: 595.28 };
const INK = "#0E1B2E";
const NAVY = "#0A1220";
const BRAND = "#4C57E8";
const TINT = "#EEF0FF";
const LINE = "#D5DEEA";
const MUTE = "#5A6A80";

const styles = StyleSheet.create({
  page: { width: A5.width, height: A5.height, backgroundColor: "#ffffff", color: INK, fontSize: 9, paddingBottom: 34 },
  band: { backgroundColor: NAVY, height: 44, paddingHorizontal: 24, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  bandName: { color: "#ffffff", fontSize: 8, letterSpacing: 1.6 },
  bandRef: { color: "#aeb6ff", fontSize: 7, letterSpacing: 0.8 },
  stripe: { backgroundColor: BRAND, height: 3 },
  body: { flex: 1, paddingHorizontal: 24, paddingTop: 22 },
  accent: { width: 34, height: 3, backgroundColor: BRAND, marginBottom: 12 },
  coverTitle: { fontSize: 26, lineHeight: 1.15, marginBottom: 10 },
  coverSub: { fontSize: 10.5, lineHeight: 1.5, color: MUTE, maxWidth: 300 },
  summary: { marginTop: 26, borderWidth: 1, borderColor: LINE, borderRadius: 6 },
  summaryRow: { flexDirection: "row", paddingVertical: 9, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: LINE },
  summaryRowLast: { flexDirection: "row", paddingVertical: 9, paddingHorizontal: 12 },
  summaryLabel: { width: 118, fontSize: 8, color: MUTE },
  summaryValue: { flex: 1, fontSize: 10 },
  notice: { marginTop: 18, backgroundColor: TINT, borderRadius: 6, padding: 12, fontSize: 8.5, lineHeight: 1.5 },
  heading: { fontSize: 8, letterSpacing: 1.4, color: BRAND, marginBottom: 12 },
  identity: { flexDirection: "row" },
  photo: { width: 96, height: 122, borderWidth: 1, borderColor: LINE, borderRadius: 4, backgroundColor: "#f6f7fb", marginRight: 14, alignItems: "center", justifyContent: "center" },
  photoImage: { width: 94, height: 120, objectFit: "cover", borderRadius: 3 },
  photoHint: { fontSize: 7, textAlign: "center", paddingHorizontal: 6, color: MUTE },
  fields: { flex: 1 },
  field: { borderBottomWidth: 0.8, borderBottomColor: LINE, paddingBottom: 4, marginBottom: 6 },
  fieldLabel: { fontSize: 6.5, color: MUTE, marginBottom: 2 },
  fieldValue: { fontSize: 11.5 },
  classBox: { marginTop: 10, backgroundColor: TINT, borderLeftWidth: 3, borderLeftColor: BRAND, borderRadius: 3, padding: 8 },
  foot: { marginTop: 12, fontSize: 7.5, lineHeight: 1.45, color: MUTE },
  langTitle: { fontSize: 15, marginBottom: 6 },
  langNote: { fontSize: 8.5, lineHeight: 1.45, color: MUTE, marginBottom: 14 },
  row: { flexDirection: "row", paddingVertical: 7, paddingHorizontal: 8, borderBottomWidth: 0.8, borderBottomColor: LINE },
  rowShade: { backgroundColor: "#f7f8fc" },
  rowLabel: { width: 122, fontSize: 8, color: MUTE },
  rowValue: { flex: 1, fontSize: 10.5 },
  cardOuter: { flex: 1, alignItems: "center", justifyContent: "center" },
  card: { width: 243, height: 153, backgroundColor: "#ffffff", borderWidth: 1, borderColor: LINE, borderRadius: 8, overflow: "hidden" },
  cardBand: { backgroundColor: NAVY, paddingVertical: 6, paddingHorizontal: 10 },
  cardBandText: { color: "#ffffff", fontSize: 6.5, letterSpacing: 1 },
  cardStripe: { backgroundColor: BRAND, height: 2 },
  cardBody: { padding: 10 },
  cardName: { fontSize: 13, marginBottom: 6 },
  cardLine: { fontSize: 8, marginTop: 2, color: MUTE },
  footer: { position: "absolute", left: 24, right: 24, bottom: 14, flexDirection: "row", justifyContent: "space-between", borderTopWidth: 0.8, borderTopColor: LINE, paddingTop: 6 },
  footerText: { fontSize: 6.5, color: MUTE },
});

function fontFor(preferred: string, fonts: Set<string>) {
  if (fonts.has(preferred)) return preferred;
  if (fonts.has("NotoSans")) return "NotoSans";
  return "Helvetica";
}

const beside = PDF_LANGUAGES.filter((language) => ["en", "fr", "es"].includes(language.code));

function Chrome({ font, reference }: { font: string; reference?: string }) {
  return (
    <View>
      <View style={styles.band}>
        <Text style={[styles.bandName, { fontFamily: font }]}>{PDF_PRODUCT.toUpperCase()}</Text>
        {reference ? <Text style={[styles.bandRef, { fontFamily: font }]}>REF {reference}</Text> : null}
      </View>
      <View style={styles.stripe} />
    </View>
  );
}

function Footer({ font }: { font: string }) {
  return (
    <View style={styles.footer} fixed>
      <Text style={[styles.footerText, { fontFamily: font }]}>
        {PDF_PRODUCT} · Translation of an existing licence. Not a government document.
      </Text>
      <Text
        style={[styles.footerText, { fontFamily: font }]}
        render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
      />
    </View>
  );
}

export function TranslationDocument({ data }: { data: TranslationPdfData }) {
  const bodyFont = fontFor("NotoSans", data.fonts);
  const rows = [
    { key: "fullName" as const, value: data.fullName },
    { key: "dob" as const, value: data.dob },
    { key: "licenceCountry" as const, value: data.licenceCountry },
    { key: "licenceNumber" as const, value: data.licenceNumber },
    { key: "issueDate" as const, value: data.issueDate },
    { key: "expiryDate" as const, value: data.expiryDate },
  ];
  const summary: [string, string][] = [
    ["Licence holder", data.fullName],
    ["Prepared on", data.preparedOn],
    ["Digital file available for", `${data.validityYears} ${data.validityYears === 1 ? "year" : "years"} from that date`],
    ["Expiry on the original licence", data.expiryDate],
  ];
  if (data.reference) summary.splice(1, 0, ["Reference", data.reference]);

  return (
    <Document title={`${PDF_PRODUCT} driving licence translation`} author={PDF_PRODUCT}>
      <Page size={A5} style={[styles.page, { fontFamily: bodyFont }]}>
        <Chrome font={bodyFont} reference={data.reference} />
        <View style={styles.body}>
          <View style={styles.accent} />
          <Text style={styles.coverTitle}>Driving licence translation</Text>
          <Text style={styles.coverSub}>
            The details in this file are a translation of a licence the holder already has. This file is not a government document.
          </Text>
          <View style={styles.summary}>
            {summary.map(([label, value], index) => (
              <View key={label} style={index === summary.length - 1 ? styles.summaryRowLast : styles.summaryRow}>
                <Text style={styles.summaryLabel}>{label}</Text>
                <Text style={styles.summaryValue}>{value}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.notice}>
            Carry the original valid licence with this translation. The dates in this file do not replace the expiry printed on that licence.
          </Text>
        </View>
        <Footer font={bodyFont} />
      </Page>

      <Page size={A5} style={[styles.page, { fontFamily: bodyFont }]}>
        <Chrome font={bodyFont} reference={data.reference} />
        <View style={styles.body}>
          <Text style={styles.heading}>PARTICULARS OF THE LICENCE HOLDER</Text>
          <View style={styles.identity}>
            <View style={styles.photo}>
              {data.portrait && data.portraitFormat ? (
                <Image style={styles.photoImage} src={{ data: data.portrait, format: data.portraitFormat }} />
              ) : (
                <Text style={styles.photoHint}>Portrait is supplied with the application</Text>
              )}
            </View>
            <View style={styles.fields}>
              {rows.map((row) => (
                <View key={row.key} style={styles.field}>
                  <Text style={styles.fieldLabel}>{beside.map((language) => language[row.key]).join("  ·  ")}</Text>
                  <Text style={styles.fieldValue}>{row.value}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={styles.classBox}>
            <Text style={styles.fieldLabel}>{beside.map((language) => language.licenceClass).join("  ·  ")}</Text>
            <Text style={styles.fieldValue}>{data.licenceClass}</Text>
          </View>
          <Text style={styles.foot}>
            Class is copied from the original licence. This translation does not add or confirm any category.
          </Text>
        </View>
        <Footer font={bodyFont} />
      </Page>

      {PDF_LANGUAGES.filter((language) => !["en"].includes(language.code)).map((language) => {
        const langFont = fontFor(language.font, data.fonts);
        return (
          <Page key={language.code} size={A5} style={[styles.page, { fontFamily: langFont }]}>
            <Chrome font={bodyFont} reference={data.reference} />
            <View style={styles.body}>
              <Text style={[styles.heading, { fontFamily: bodyFont }]}>{language.name.toUpperCase()}</Text>
              <Text style={styles.langTitle}>{language.title}</Text>
              <Text style={styles.langNote}>{language.note}</Text>
              {[...rows, { key: "licenceClass" as const, value: data.licenceClass }].map((row, index) => (
                <View key={row.key} style={index % 2 === 0 ? [styles.row, styles.rowShade] : styles.row}>
                  <Text style={styles.rowLabel}>{language[row.key]}</Text>
                  <Text style={styles.rowValue}>{row.value}</Text>
                </View>
              ))}
            </View>
            <Footer font={bodyFont} />
          </Page>
        );
      })}

      <Page size={A5} style={[styles.page, { fontFamily: bodyFont }]}>
        <Chrome font={bodyFont} reference={data.reference} />
        <View style={styles.body}>
          <Text style={styles.heading}>PRINTED CARD</Text>
          <View style={styles.cardOuter}>
            <View style={styles.card}>
              <View style={styles.cardBand}>
                <Text style={styles.cardBandText}>{PDF_PRODUCT.toUpperCase()}</Text>
              </View>
              <View style={styles.cardStripe} />
              <View style={styles.cardBody}>
                <Text style={styles.cardName}>{data.fullName}</Text>
                <Text style={styles.cardLine}>{data.licenceCountry}</Text>
                <Text style={styles.cardLine}>{data.licenceNumber}</Text>
                <Text style={styles.cardLine}>Class {data.licenceClass}</Text>
                <Text style={styles.cardLine}>Original expiry {data.expiryDate}</Text>
              </View>
            </View>
          </View>
          <Text style={styles.foot}>
            Card size is about 86 × 54 mm. It repeats the translation. It is not a substitute for the original licence.
          </Text>
        </View>
        <Footer font={bodyFont} />
      </Page>
    </Document>
  );
}
