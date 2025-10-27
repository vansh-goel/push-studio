import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
// Enhanced ui functionality


const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-black transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 shadow-brutalist hover:shadow-brutalist-lg",
    {
        variants: {
            variant: {
                default: "bg-purple-200 text-black border-2 border-black hover:bg-purple-300",
                destructive:
                    "bg-red-200 text-red-800 border-2 border-black hover:bg-red-300",
                outline:
                    "border-2 border-black bg-white text-black hover:bg-gray-100",
                secondary:
                    "bg-blue-200 text-black border-2 border-black hover:bg-blue-300",
                ghost: "hover:bg-gray-100 text-black",
                link: "text-black underline-offset-4 hover:underline",
                push: "bg-purple-200 text-black border-2 border-black hover:bg-purple-300 shadow-brutalist hover:shadow-brutalist-lg",
                "base-outline": "border-2 border-black text-black hover:bg-purple-200",
                glass: "bg-white/80 text-black border-2 border-black hover:bg-white",
                brutalist: "bg-yellow-200 text-black border-3 border-black hover:bg-yellow-300 shadow-brutalist-lg",
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-8 rounded-lg px-3 text-xs",
                lg: "h-12 rounded-lg px-6 text-base",
                xl: "h-14 rounded-lg px-8 text-lg",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }