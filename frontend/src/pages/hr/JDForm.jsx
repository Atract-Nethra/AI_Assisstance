import { useState } from "react";
import { createJob } from "../../services/jobService";
import { useAuth } from "../../context/AuthContext";

export default function JDForm() {
  const { currentUser } = useAuth();
  const [form, setForm] = useState({
    title: "",
    skills: "",
    location: "",
    experience: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createJob(
      {
        ...form,
        skills: form.skills.split(",").map(s => s.trim()),
      },
      currentUser.uid
    );
    alert("Job Description added");
    setForm({ title: "", skills: "", location: "", experience: "" });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Add Job Description</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="input" placeholder="Job Title"
          onChange={e => setForm({ ...form, title: e.target.value })} />

        <input className="input" placeholder="Skills (comma separated)"
          onChange={e => setForm({ ...form, skills: e.target.value })} />

        <input className="input" placeholder="Location"
          onChange={e => setForm({ ...form, location: e.target.value })} />

        <input className="input" placeholder="Experience"
          onChange={e => setForm({ ...form, experience: e.target.value })} />

        <button className="btn-primary w-full">Save JD</button>
      </form>
    </div>
  );
}
