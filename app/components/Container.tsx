import { cn } from "~/utils/helpers";

interface IContainer {
  children: React.ReactNode;
  className?: string | undefined;
}

export function Container({ children, className }: IContainer) {
  const baseStyles = "flex flex-col items-center justify-center";
  return <div className={cn(baseStyles, className)}>{children}</div>;
}

export default Container;
