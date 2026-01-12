import { ButtonHTMLAttributes, forwardRef } from "react";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "coral";
    size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        const baseStyles =
            "inline-flex items-center justify-center rounded-full font-bold transition-all focus:outline-none focus:ring-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

        const variants = {
            primary: "bg-primary text-deep-teal hover:bg-primary/80 focus:ring-primary/50",
            secondary: "bg-deep-teal text-white hover:bg-deep-teal/90 focus:ring-deep-teal/50",
            outline: "border-2 border-deep-teal text-deep-teal hover:bg-deep-teal/10 focus:ring-deep-teal/50",
            ghost: "text-deep-teal hover:bg-deep-teal/10 focus:ring-deep-teal/50",
            coral: "bg-coral/10 text-coral hover:bg-coral/20 focus:ring-coral/50",
        };

        const sizes = {
            sm: "h-9 px-4 text-sm",
            md: "h-11 px-6 text-base",
            lg: "h-14 px-8 text-lg",
        };

        return (
            <button
                ref={ref}
                className={twMerge(baseStyles, variants[variant], sizes[size], className)}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button };
