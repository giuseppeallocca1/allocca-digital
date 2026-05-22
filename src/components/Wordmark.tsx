import logoImg from "@/assets/allocca-digital-logo.webp";

interface WordmarkProps {
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}

const sizes = {
  sm: "h-7",
  md: "h-9",
  lg: "h-16",
};

const Wordmark = ({ size = "md", inverted = false, className = "" }: WordmarkProps) => {
  return (
    <img
      src={logoImg}
      alt="Allocca Digital"
      className={`${sizes[size]} w-auto object-contain ${inverted ? "invert" : ""} ${className}`}
    />
  );
};

export default Wordmark;