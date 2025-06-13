// src/components/ui/button.jsx

export function Button({ children, onClick, type = "button", className = "", variant = "default" }) {
  const base = "px-4 py-2 font-semibold rounded-md transition duration-200";

  const variants = {
    default: "bg-blue-600 hover:bg-blue-700 text-white",
    outline: "border border-white text-white hover:text-blue-900 hover:bg-blue-200",
  };

  const variantClasses = variants[variant] || variants.default;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}
