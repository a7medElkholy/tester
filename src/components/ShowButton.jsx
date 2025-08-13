export default function ShowButton({ onClick, label, color = "blue" }) {
  const colors = {
    blue: "bg-blue-500 hover:bg-blue-600",
    gray: "bg-gray-500 hover:bg-gray-600",
  };

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 ${colors[color]} text-white rounded-lg transition`}
    >
      {label}
    </button>
  );
}
