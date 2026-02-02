import { useState } from "react";
import { searchCandidates } from "../../services/candidateService";
import { analyzeResume } from "../../services/aiService";

export default function CandidateSearch() {
  const [filters, setFilters] = useState({});
  const [candidates, setCandidates] = useState([]);
  const [jdText, setJdText] = useState("");

  const handleSearch = async () => {
    const results = await searchCandidates(filters);
    setCandidates(results);
  };

  const runAI = async (candidate) => {
    await analyzeResume({
      resumeText: "Resume text extracted from PDF",
      jdText,
      candidateId: candidate.id,
    });
    alert("AI analysis completed");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-6">
      <h2 className="text-xl font-bold mb-4">
        Candidate Search & AI Analysis
      </h2>

      <textarea
        className="input mb-4"
        placeholder="Paste Job Description here"
        onChange={(e) => setJdText(e.target.value)}
      />

      <div className="grid grid-cols-3 gap-3 mb-4">
        <input
          className="input"
          placeholder="Skill"
          onChange={(e) =>
            setFilters({ ...filters, skill: e.target.value })
          }
        />
        <input
          className="input"
          placeholder="Location"
          onChange={(e) =>
            setFilters({
              ...filters,
              location: e.target.value,
            })
          }
        />
        <select
          className="input"
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
        >
          <option value="">Status</option>
          <option value="applied">Applied</option>
          <option value="eligible_for_interview">
            Eligible
          </option>
        </select>
      </div>

      <button className="btn-primary mb-4" onClick={handleSearch}>
        Search
      </button>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th>Name</th>
            <th>Status</th>
            <th>Score</th>
            <th>AI</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c) => (
            <tr key={c.id} className="border-b text-center">
              <td>{c.name}</td>
              <td>{c.status}</td>
              <td>{c.matchScore ?? "-"}</td>
              <td>
                <button
                  className="btn-primary text-xs"
                  onClick={() => runAI(c)}
                >
                  Run AI
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
