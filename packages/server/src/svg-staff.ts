/**
 * Verovio renders one `<g class="staff">` group per staff per measure. That
 * group's id is the MEI `<staff>` id, whose `@n` is the 1-based staff number;
 * note ids exist only in the SVG, so the staff a note is engraved on can only
 * be recovered by walking the rendered page. Only `<g>` opens and closes change
 * the answer, so a `g` stack scan is enough — no XML parser needed.
 */
export function collectStaffByElementId(
  svg: string,
  getStaffNumber: (staffGroupId: string) => string | undefined,
): Map<string, string> {
  const result = new Map<string, string>();
  const stack: (string | undefined)[] = [];
  let staff: string | undefined;

  for (const match of svg.matchAll(/<\/g>|<g\b[^>]*>/g)) {
    const tag = match[0];
    if (tag === "</g>") {
      staff = stack.pop();
      continue;
    }

    const id = getAttribute(tag, "id");
    const className = getAttribute(tag, "class") ?? "";
    const isStaff = className.split(/\s+/).includes("staff");
    const selfClosing = tag.endsWith("/>");
    const nextStaff = isStaff && id !== undefined
      ? getStaffNumber(id)
      : staff;

    if (!selfClosing) {
      stack.push(staff);
      staff = nextStaff;
    }
    if (id !== undefined && nextStaff !== undefined) {
      result.set(id, nextStaff);
    }
  }

  return result;
}

function getAttribute(tag: string, name: string): string | undefined {
  const match = new RegExp(`${name}="([^"]*)"`).exec(tag);
  return match?.[1];
}
