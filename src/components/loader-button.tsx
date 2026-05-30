import { Loader2 } from "lucide-react";
import { Button, ButtonProps } from "@/components/ui/button";
import { ReactNode } from "react";

interface LoaderButtonProps extends ButtonProps {
  isLoading: boolean;
  children: ReactNode;
}

export function LoaderButton({ isLoading, children, ...props }: LoaderButtonProps) {
  return (
    <Button disabled={isLoading} {...props}>
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </Button>
  );
}
