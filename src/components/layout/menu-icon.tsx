import { cn } from "@/lib/cn";

const bar =
  "absolute right-0 h-[2.5px] rounded-xs bg-current transition-[transform,width,opacity] duration-250 motion-reduce:transition-none";

/** Tiga garis, yang bawah lebih pendek, berubah menjadi tanda silang saat menu terbuka. */
export function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-5 w-7">
      <span className={cn(bar, "top-0 w-7", isOpen && "translate-y-[8.75px] rotate-45")} />
      <span className={cn(bar, "top-[8.75px] w-7", isOpen && "opacity-0")} />
      <span
        className={cn(
          bar,
          "top-[17.5px]",
          isOpen ? "w-7 -translate-y-[8.75px] -rotate-45" : "w-4.5 group-hover:w-7",
        )}
      />
    </span>
  );
}
