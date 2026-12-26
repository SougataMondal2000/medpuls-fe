const colors = {
  emerald: "bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
  blue: "bg-blue-50 text-blue-600 hover:bg-blue-100",
  red: "bg-red-50 text-red-600 hover:bg-red-100",
};

export default function ActionButton({
  children,
  onClick,
  title,
  color,
  disabled = false,
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-9 w-9 items-center justify-center rounded-xl transition disabled:cursor-not-allowed disabled:opacity-50 ${colors[color]}`}
    >
      {children}
    </button>
  );
}
