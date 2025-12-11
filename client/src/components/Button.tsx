export function Button({ children, ...props }) {
  return (
    <button
      {...props}
      className="px-5 py-2 bg-blue-600 text-white rounded-xl disabled:opacity-50"
    >
      {children}
    </button>
  );
}
