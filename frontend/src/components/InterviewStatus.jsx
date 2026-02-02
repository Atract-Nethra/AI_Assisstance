export default function InterviewTimeline() {
  const rounds = ["Resume Shortlisted", "HR Round", "Tech Round", "Final"];

  return (
    <div className="ai-card">
      <h3 className="font-semibold mb-3">Interview Progress</h3>
      {rounds.map((r, i) => (
        <div key={i} className="mb-2 text-cyan-400">✔ {r}</div>
      ))}
    </div>
  );
}
