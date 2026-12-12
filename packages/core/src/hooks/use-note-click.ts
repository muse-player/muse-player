import { useEffect } from "react";

export interface UseNoteClickOptions {
  getTimeForElement: (xmlId: string) => null | number;
  onNoteClick: (xmlId: string, timeInSeconds: number) => void;
}

/**
 * Maps clicks on score notes back to their time in the timemap.
 *
 * The click handler walks up from `event.target` to the container and takes
 * the first ancestor id that `getTimeForElement` resolves, so clicking a
 * notehead, stem, or glyph still lands on the enclosing `<g id="…">` note.
 * Elements outside the timemap (measures, clefs, dynamics) resolve to
 * `null`, keeping them inert.
 */
export function useNoteClick(
  containerReference: React.RefObject<HTMLDivElement | null>,
  options: UseNoteClickOptions,
): void {
  const { getTimeForElement, onNoteClick } = options;

  useEffect(() => {
    const container = containerReference.current;
    if (!container)
      return;

    const resolveTarget = (target: EventTarget | null): null | { id: string; time: number } => {
      if (!(target instanceof Element))
        return null;
      let element: Element | null = target;
      while (element && element !== container) {
        const id = element.getAttribute("id");
        if (id) {
          const time = getTimeForElement(id);
          if (time !== null)
            return { id, time };
        }
        element = element.parentElement;
      }
      return null;
    };

    const handleClick = (event: MouseEvent) => {
      if (event.button !== 0)
        return;
      const target = resolveTarget(event.target);
      if (target)
        onNoteClick(target.id, target.time);
    };
    const handlePointerMove = (event: PointerEvent) => {
      const cursor = resolveTarget(event.target)
        ? "pointer"
        : "";
      if (container.style.cursor !== cursor)
        container.style.cursor = cursor;
    };
    const handlePointerLeave = () => {
      container.style.cursor = "";
    };

    container.addEventListener("click", handleClick);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      container.removeEventListener("click", handleClick);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      container.style.cursor = "";
    };
  }, [containerReference, getTimeForElement, onNoteClick]);
}
