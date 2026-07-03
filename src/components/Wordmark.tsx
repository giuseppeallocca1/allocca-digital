import logoImg from "@/assets/allocca-wordmark.png";
import logoWhite from "@/assets/allocca-wordmark-white.png";

interface WordmarkProps {
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}

const sizes = {
  sm: "h-5",
  md: "h-7",
  lg: "h-12",
};

const Wordmark = ({ size = "md", inverted = false, className = "" }: WordmarkProps) => {
  return (
    <img
      src={inverted ? logoWhite : logoImg}
      alt="Allocca Digital"
      className={`${sizes[size]} w-auto object-contain ${className}`}
    />
  );
};

export default Wordmark;