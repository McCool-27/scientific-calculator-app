import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const calculatorButtonVariants = cva(
  "h-12 text-lg font-semibold transition-all duration-200 active:scale-95 shadow-button border-0",
  {
    variants: {
      variant: {
        number: "bg-calc-number hover:bg-calc-number/80 text-foreground",
        operator: "bg-calc-operator hover:bg-calc-operator/80 text-accent-foreground",
        equals: "bg-gradient-primary hover:opacity-90 text-primary-foreground",
        clear: "bg-calc-clear hover:bg-calc-clear/80 text-destructive-foreground",
        scientific: "bg-calc-scientific hover:bg-calc-scientific/80 text-accent-foreground",
        memory: "bg-calc-memory hover:bg-calc-memory/80 text-muted-foreground",
      },
      size: {
        default: "col-span-1",
        wide: "col-span-2",
      },
    },
    defaultVariants: {
      variant: "number",
      size: "default",
    },
  }
);

interface CalculatorButtonProps 
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof calculatorButtonVariants> {
  children: React.ReactNode;
}

export const CalculatorButton = ({ 
  className, 
  variant, 
  size, 
  children, 
  ...props 
}: CalculatorButtonProps) => {
  return (
    <Button
      className={cn(calculatorButtonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </Button>
  );
};