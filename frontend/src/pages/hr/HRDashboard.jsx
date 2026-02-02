import JDForm from "./JDForm";
import CandidateSearch from "./CandidateSearch";
import GroupChat from "../../components/GroupChat";

export default function HRDashboard() {
  return (
    <div className="p-8 space-y-6">
      <JDForm />
      <CandidateSearch />
      <GroupChat chatId="admin_hr" canPost={true} />
    </div>
  );
}
