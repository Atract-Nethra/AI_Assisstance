export default function CalendlyEmbed({ link }) {
  if (!link) return null;

  return (
    <div className="ai-card">
      <h3 className="font-semibold mb-2">Book Interview Slot</h3>
      <iframe
        src={link}
        width="100%"
        height="600"
        frameBorder="0"
        title="Calendly"
      />
    </div>
  );
}
