import { Check, ChevronDown } from "lucide-react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import type { ComponentProps } from "react";
import { cn } from "cn";

const Select = SelectPrimitive.Root;

function SelectTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        "flex h-10 w-full items-center justify-between gap-2 rounded-lg bg-[#f1f3ed] px-3 text-left text-sm font-bold text-[#35463a] outline-none transition hover:bg-[#e9eee5] focus-visible:ring-2 focus-visible:ring-[#9dbb8c] data-popup-open:bg-[#e9eee5]",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown className="size-4 shrink-0 text-[#42634a] transition-transform data-popup-open:rotate-180" />
    </SelectPrimitive.Trigger>
  );
}

const SelectValue = SelectPrimitive.Value;

function SelectContent({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Popup>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner className="z-[999]" sideOffset={6} alignItemWithTrigger={false}>
        <SelectPrimitive.Popup
          className={cn(
            "z-[999] max-h-72 min-w-[var(--anchor-width)] overflow-hidden rounded-xl border border-[#e4e6dd] bg-[#fbfaf6] p-1.5 text-[#35463a] shadow-[0_16px_40px_rgba(38,55,45,.16)] outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className,
          )}
          {...props}
        >
          <SelectPrimitive.List className="max-h-72 overflow-y-auto">
            {children}
          </SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        "relative flex min-h-9 w-full cursor-pointer items-center rounded-lg py-2 pl-3 pr-9 text-sm outline-none transition-colors data-highlighted:bg-[#edf2e8] data-highlighted:text-[#26372d] data-selected:font-bold data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-3 inline-flex items-center justify-center text-[#42634a]">
        <Check className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue };

