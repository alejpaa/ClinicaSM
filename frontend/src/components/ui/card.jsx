// src/components/ui/card.jsx

export function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`rounded-lg border bg-white p-4 shadow ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardContent({ children, className = "", ...props }) {
  return (
    <div className={`mt-2 text-gray-700 ${className}`} {...props}>
      {children}
    </div>
  );
}
