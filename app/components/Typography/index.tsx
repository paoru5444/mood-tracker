import { cn } from "~/utils/helpers";
import { styles } from "./styles";
import type { TypographyVariants } from "~/theme/models";

interface TypographyProps {
  variant?: TypographyVariants;
  className?: string | undefined;
  children: React.ReactNode;
}

function Typography({
  variant = "body",
  className,
  children,
}: TypographyProps) {
  return (
    <span className={cn(styles.base, styles.variants[variant], className)}>
      {children}
    </span>
  );
}

export default Typography;
