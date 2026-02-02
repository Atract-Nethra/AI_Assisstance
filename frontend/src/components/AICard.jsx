export default function AICard({ title, children }) {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/10">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <div className="text-gray-300">{children}</div>
    </div>
  );
}
