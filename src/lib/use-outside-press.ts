import { useEffect, useEffectEvent } from "react";
import type { RefObject } from "react";

/** Memanggil onPress saat pengunjung menekan di luar elemen, selama isActive. */
export function useOutsidePress(
  ref: RefObject<HTMLElement | null>,
  isActive: boolean,
  onPress: () => void,
) {
  const handlePress = useEffectEvent(onPress);

  useEffect(() => {
    if (!isActive) return;
    const listener = (event: PointerEvent) => {
      if (event.target instanceof Node && !ref.current?.contains(event.target)) handlePress();
    };
    document.addEventListener("pointerdown", listener);
    return () => document.removeEventListener("pointerdown", listener);
  }, [ref, isActive]);
}
