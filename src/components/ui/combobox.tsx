import { Check, ChevronDown } from "lucide-react";
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import type { ComponentProps } from "react";
import { cn } from "cn";

const Combobox = ComboboxPrimitive.Root;

function ComboboxInputGroup({
  className,
  ...props
}: ComponentProps<typeof ComboboxPrimitive.InputGroup>) {
  return (
    <ComboboxPrimitive.InputGroup
      className={cn(
        "flex h-10 w-full items-center rounded-lg bg-[#f1edf5] px-3 text-sm font-bold text-[#574666] transition focus-within:ring-2 focus-within:ring-[#b795d0]",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxInput({
  className,
  ...props
}: ComponentProps<typeof ComboboxPrimitive.Input>) {
  return (
    <ComboboxPrimitive.Input
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent text-left outline-none placeholder:text-[#898f87]",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxPrimitive.Trigger>) {
  return (
    <ComboboxPrimitive.Trigger
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-md text-[#70439a] outline-none transition hover:bg-[#e9e0f0] focus-visible:ring-2 focus-visible:ring-[#b795d0]",
        className,
      )}
      {...props}
    >
      {children ?? <ChevronDown className="size-4" />}
    </ComboboxPrimitive.Trigger>
  );
}

function ComboboxContent({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxPrimitive.Popup>) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner className="z-[999]" sideOffset={6}>
        <ComboboxPrimitive.Popup
          className={cn(
            "max-h-72 min-w-[var(--anchor-width)] overflow-hidden rounded-xl border border-[#e8dff0] bg-[#fbf9fd] p-1.5 text-[#574666] shadow-[0_16px_40px_rgba(63,38,82,.16)] outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className,
          )}
          {...props}
        >
          {children}
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxList({
  className,
  ...props
}: ComponentProps<typeof ComboboxPrimitive.List>) {
  return (
    <ComboboxPrimitive.List
      className={cn("max-h-72 overflow-y-auto", className)}
      {...props}
    />
  );
}

function ComboboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxPrimitive.Item>) {
  return (
    <ComboboxPrimitive.Item
      className={cn(
        "relative flex min-h-9 w-full cursor-pointer items-center rounded-lg py-2 pl-3 pr-9 text-sm outline-none transition-colors data-highlighted:bg-[#f0e8f7] data-highlighted:text-[#30243b] data-selected:font-bold data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator className="absolute right-3 inline-flex items-center justify-center text-[#70439a]">
        <Check className="size-4" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxEmpty({
  className,
  ...props
}: ComponentProps<typeof ComboboxPrimitive.Empty>) {
  return (
    <ComboboxPrimitive.Empty
      className={cn("px-3 py-6 text-center text-sm text-[#898f87]", className)}
      {...props}
    />
  );
}

export {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
};
