import type { ButtonHTMLAttributes } from "react";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
}

export default function PrimaryButton({ className = "", fullWidth = true, ...props }: PrimaryButtonProps) {
  return (
    <button
      {...props}
      className={`tap-scale rounded-full bg-celo px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,200,117,0.28)] transition duration-200 hover:brightness-95 ${fullWidth ? "w-full" : ""} ${className}`}
    />
  );
}
