export default function PageHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="pagehead">
      <div className="wrap">
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
    </div>
  );
}
