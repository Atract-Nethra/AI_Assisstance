export default function Register() {
  return (
    <div className="ai-bg min-h-screen flex justify-center items-center">
      <div className="ai-card w-[420px] space-y-4">
        <h2 className="text-xl font-bold">Candidate Registration</h2>
        <input placeholder="Full Name" className="w-full p-3 bg-black/30 rounded-xl" />
        <input placeholder="Email" className="w-full p-3 bg-black/30 rounded-xl" />
        <input placeholder="Role Applied" className="w-full p-3 bg-black/30 rounded-xl" />
        <button className="ai-btn w-full">Create Account</button>
      </div>
    </div>
  );
}
