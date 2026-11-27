"use client";

type MyButtonProps = {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
};

export default function MyButton({
  label,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}: MyButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 text-white   ${className}`}
    >
      {label}
    </button>
  );
}