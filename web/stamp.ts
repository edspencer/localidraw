// Stamping: a key (STAMP_KEY) puts another copy of the last thing added to the canvas where the mouse is. Pure, so it
// runs in Node (test/stamp.test.ts); web/CanvasView.tsx notes what's added and handles the key.

/** The key that stamps. Excalidraw leaves it free: its tools take V R D O A L P X T E H F K, and Q G S I do more. */
export const STAMP_KEY = "c";

/** The parts of an Excalidraw element stamping reads and rewrites; the rest is copied as it is. */
export type Stampable = {
  id: string;
  type: string;
  x: number;
  y: number;
  isDeleted: boolean;
  groupIds: readonly string[];
  frameId: string | null;
  boundElements: readonly { id: string; type: string }[] | null;
  containerId?: string | null;
  startBinding?: { elementId: string } | null;
  endBinding?: { elementId: string } | null;
};

/**
 * What a stamp copies, given the ids added last: those still on the canvas, a label's shape with it (a label added
 * to a shape stamps the shape), and each shape's label. In the canvas's order, so the copies stack as these do.
 */
export function stampable<T extends Stampable>(elements: readonly T[], added: readonly string[]): T[] {
  const byId = new Map(elements.map((e) => [e.id, e]));
  const live = (id: string | null | undefined) => {
    const e = id ? byId.get(id) : undefined;
    return e && !e.isDeleted ? e : undefined;
  };
  const wanted = new Set<string>();
  for (const id of added) {
    const e = live(id);
    if (!e) continue;
    const shape = live(e.containerId) ?? e;
    wanted.add(shape.id);
    for (const b of shape.boundElements ?? []) if (b.type === "text" && live(b.id)) wanted.add(b.id);
  }
  return elements.filter((e) => wanted.has(e.id));
}

const randomId = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(15));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_");
};
const randomInt = () => crypto.getRandomValues(new Uint32Array(1))[0] >>> 1;

/**
 * New copies of `elements`, moved by (dx, dy): new ids, seeds and groups, at version 1, with no place in the stack yet
 * (Excalidraw gives each one when it's added). Links between them (a label and its shape, an arrow and what it's
 * bound to, a frame and what's in it) point at the copies; links to anything not copied are dropped.
 */
export function stamp<T extends Stampable>(elements: readonly T[], dx: number, dy: number, now = Date.now()): T[] {
  const ids = new Map(elements.map((e) => [e.id, randomId()]));
  const groups = new Map<string, string>();
  const group = (g: string) => groups.get(g) ?? groups.set(g, randomId()).get(g)!;
  const bound = (b: { elementId: string } | null | undefined) =>
    b && ids.has(b.elementId) ? { ...b, elementId: ids.get(b.elementId)! } : null;
  return elements.map((e) => {
    const copy = {
      ...e,
      id: ids.get(e.id)!,
      x: e.x + dx,
      y: e.y + dy,
      groupIds: e.groupIds.map(group),
      frameId: e.frameId && ids.has(e.frameId) ? ids.get(e.frameId)! : null,
      boundElements: e.boundElements?.filter((b) => ids.has(b.id)).map((b) => ({ ...b, id: ids.get(b.id)! })) ?? null,
      seed: randomInt(),
      version: 1,
      versionNonce: randomInt(),
      index: null,
      isDeleted: false,
      updated: now,
    } as T;
    if ("containerId" in e) copy.containerId = e.containerId && ids.has(e.containerId) ? ids.get(e.containerId)! : null;
    if ("startBinding" in e) copy.startBinding = bound(e.startBinding);
    if ("endBinding" in e) copy.endBinding = bound(e.endBinding);
    return copy;
  });
}

/**
 * How far to move `bounds` ([minX, minY, maxX, maxY]) so it's centred on `at`, with its top left on the grid when
 * there's one.
 */
export function offsetTo(bounds: readonly [number, number, number, number], at: { x: number; y: number }, grid: number | null) {
  const [minX, minY, maxX, maxY] = bounds;
  let left = at.x - (maxX - minX) / 2;
  let top = at.y - (maxY - minY) / 2;
  if (grid) {
    left = Math.round(left / grid) * grid;
    top = Math.round(top / grid) * grid;
  }
  return { dx: left - minX, dy: top - minY };
}
