export default function InterviewRounds({ round }) {
  const rounds = [
    "Resume Shortlisted",
    "HR Round",
    "Tech Round 1",
    "Tech Round 2",
    "Final Decision",
  ];

  return (
    <div className="ai-card">
      <h3 className="font-semibold mb-3">Interview Rounds</h3>
      {rounds.map((r, i) => (
        <div
          key={i}
          className={r === round ? "text-cyan-400 font-bold" : "text-gray-400"}
        >
          {r}
        </div>
      ))}
    </div>
  );
}
