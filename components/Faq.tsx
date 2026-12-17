import { FAQS } from "@/lib/content";

export default function Faq({ limit }: { limit?: number }) {
  return (
    <div className="faq">
      {FAQS.slice(0, limit).map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
