import { useState } from "react";

export default function Login() {
  const [role, setRole] = useState("candidate");

  return (
    <div className="ai-bg min-h-screen flex items-center justify-center">
      <div className="ai-card w-[380px] space-y-6">
        <h1 className="text-2xl font-bold text-center">AI Recruitment Login</h1>

        <select
          className="w-full bg-black/30 p-3 rounded-xl"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="hr">HR</option>
          <option value="candidate">Candidate</option>
        </select>

        <input placeholder="Email" className="w-full p-3 rounded-xl bg-black/30" />
        <input type="password" placeholder="Password" className="w-full p-3 rounded-xl bg-black/30" />

        <button className="ai-btn w-full">Login as {role}</button>
      </div>
    </div>
  );
}
