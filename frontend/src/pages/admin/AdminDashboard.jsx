import GroupChat from "../../components/GroupChat";

export default function AdminDashboard() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Admin Control Panel</h2>
      <GroupChat chatId="admin_hr" canPost={true} />
    </div>
  );
}
