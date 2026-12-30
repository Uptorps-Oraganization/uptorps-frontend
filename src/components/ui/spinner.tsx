import { cn } from "cn";
import { Loader2Icon, LoaderPinwheelIcon } from "lucide-react";

function SpinnerWheel({ className, ...props }: React.ComponentProps<"svg">) {
  return <LoaderPinwheelIcon data-slot="spinner" role="status" aria-label="Loading" className={cn("mr-2 size-4 animate-spin", className)} {...props} />;
}

function SpinnerCircle({ className, ...props }: React.ComponentProps<"svg">) {
  return <Loader2Icon data-slot="spinner" role="status" aria-label="Loading" className={cn("mr-2 size-4 animate-spin", className)} {...props} />;
}

export { SpinnerCircle, SpinnerWheel };
