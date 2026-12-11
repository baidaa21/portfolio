export default function SectionHead({
  watermark,
  title,
  aside,
  as: Tag = "h2",
}: {
  watermark: string;
  title: string;
  aside?: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="sec-head" data-reveal>
      <span className="wm" aria-hidden>{watermark}</span>
      <Tag className="sec-title">
        <span className="slash">/</span>
        {title}
      </Tag>
      {aside && <div className="sec-aside">{aside}</div>}
    </div>
  );
}
