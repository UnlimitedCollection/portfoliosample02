import { HTMLAttributes, forwardRef } from "react";
import { twMerge } from "tailwind-merge";

interface CardProps extends HTMLAttributes<HTMLDivElement> { }

const Card = forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => {
    return (
        <div
            ref={ref}
            className={twMerge(
                "bg-cream p-6 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-white",
                className
            )}
            {...props}
        />
    );
});
Card.displayName = "Card";

export { Card };
