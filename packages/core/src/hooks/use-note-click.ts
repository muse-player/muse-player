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
 * notehead or glyph still lands on the enclosing `<g id="…">` note.
 *
 * Chord-level decorations (stems, augmentation dots) carry ids of their own
 * but are siblings of the chord's notes rather than ancestors, so a chord
 * ancestor is used as a fallback: the earliest-sounding note of the chord
 * wins. Clicks inside a note group, and elements outside the timemap
 * (measures, clefs, dynamics), resolve to `null`, keeping them inert.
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

    const resolveChord = (chord: Element): null | { id: string; time: number } => {
      let best: null | { id: string; time: number } = null;
      for (const child of chord.children) {
        if (!child.classList.contains("note"))
          continue;
        const id = child.getAttribute("id");
        if (!id)
          continue;
        const time = getTimeForElement(id);
        if (time !== null && (!best || time < best.time))
          best = { id, time };
      }
      return best;
    };

    const resolveTarget = (target: EventTarget | null): null | { id: string; time: number } => {
      if (!(target instanceof Element))
        return null;

      let chord: Element | null = null;
      let hasNoteAncestor = false;
      let element: Element | null = target;
      while (element && element !== container) {
        const id = element.getAttribute("id");
        if (id) {
          const time = getTimeForElement(id);
          if (time !== null)
            return { id, time };
        }
        if (element.classList.contains("note"))
          hasNoteAncestor = true;
        else if (!chord && element.classList.contains("chord"))
          chord = element;
        element = element.parentElement;
      }

      // Chord-level stems and dots are siblings of the notes, not ancestors.
      return !chord || hasNoteAncestor
        ? null
        : resolveChord(chord);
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
