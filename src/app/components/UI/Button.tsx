interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  onClick,
  disabled,
}: ButtonProps) {
  const baseStyles =
    "w-full px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-offset-2";

  const variants = {
    // Синяя кнопка (primary)
    primary: `
      bg-[#2662F3] 
      text-[#FFFFFF] 
      hover:bg-[#709AFE] 
      active:bg-[#1450E0] 
      focus:ring-[#2662F3]
    `,

    // Серая кнопка (secondary)
    secondary: `
      bg-[#E7EBF2] 
      text-[#1F242A] 
      hover:bg-[#F4F5F7] 
      active:bg-[#E7EBF2] 
      focus:ring-[#E7EBF2]
    `,
  };

  return (
    <button
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
