import { cn } from "../../utils/helpers";
import Typography from "../Typography";
import { styles } from "./styles";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}

const Button = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cn(
        styles.base,
        styles.variants[variant],
        styles.sizes[size],
        className
      )}
      {...props}
    >
      <Typography variant="h5">{children}</Typography>
    </button>
  );
};

export default Button;
