import ResumeUpload from "../../components/ResumeUpload";
import CalendlyEmbed from "../../components/CalendlyEmbed";
import InterviewRounds from "../../components/InterviewRounds";
import GroupChat from "../../components/GroupChat";
import { useAuth } from "../../context/AuthContext";

export default function CandidateDashboard() {
  const { user } = useAuth();

  return (
    <div className="ai-bg min-h-screen p-6 grid gap-6">
      <ResumeUpload />
      <CalendlyEmbed link="https://calendly.com/your-link" />
      <InterviewRounds round="HR Round" />
      <GroupChat chatId={`hr_candidate_${user.uid}`} canPost={false} />
    </div>
  );
}
