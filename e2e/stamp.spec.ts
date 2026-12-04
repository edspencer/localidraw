// The stamp key (web/stamp.ts): another copy of the last thing added, where the mouse is.
import type { Page } from "@playwright/test";
import { drawRectangle, expect, onScreen, test } from "./fixtures.ts";

type Shape = { id: string; type: string; x: number; y: number; width: number; height: number; text?: string; containerId?: string | null };

const shapes = (page: Page) => page.evaluate(() => window.localidraw!.api.getSceneElements().map((e) => ({
  id: e.id, type: e.type, x: e.x, y: e.y, width: e.width, height: e.height,
  text: "text" in e ? e.text : undefined, containerId: "containerId" in e ? e.containerId : undefined,
})) as Shape[]);

/** The scene point under a point on the page. */
const sceneAt = (page: Page, x: number, y: number) => page.evaluate(([cx, cy]) => {
  const a = window.localidraw!.api.getAppState();
  return { x: (cx - a.offsetLeft) / a.zoom.value - a.scrollX, y: (cy - a.offsetTop) / a.zoom.value - a.scrollY };
}, [x, y]);

test("c puts a copy of the rectangle just drawn where the mouse is, and saves it; undo takes it away", async ({ page, folder, open }) => {
  await open("notes.excalidraw");
  await drawRectangle(page);
  await expect.poll(async () => (await shapes(page)).length).toBe(2);
  const drawn = (await shapes(page)).find((e) => e.id !== "note")!;

  await page.mouse.move(700, 300);
  await page.keyboard.press("c");
  await expect.poll(async () => (await shapes(page)).length).toBe(3);
  const copy = (await shapes(page)).find((e) => e.id !== "note" && e.id !== drawn.id)!;
  expect(copy.type).toBe("rectangle");
  expect([copy.width, copy.height]).toEqual([drawn.width, drawn.height]);
  const at = await sceneAt(page, 700, 300);
  expect(copy.x + copy.width / 2).toBeCloseTo(at.x, 0);
  expect(copy.y + copy.height / 2).toBeCloseTo(at.y, 0);
  expect(await page.evaluate(() => Object.keys(window.localidraw!.api.getAppState().selectedElementIds))).toEqual([copy.id]);
  await expect.poll(() => folder.elements("notes.excalidraw").map((e) => e.id).sort()).toEqual(["note", drawn.id, copy.id].sort());

  // Again, somewhere else: a copy of the copy, which is the same shape.
  await page.mouse.move(700, 500);
  await page.keyboard.press("c");
  await expect.poll(async () => (await shapes(page)).length).toBe(4);

  await page.keyboard.press("ControlOrMeta+z");
  await expect.poll(async () => (await shapes(page)).length).toBe(3);
});

test("what was in the file when it opened isn't stamped: c does nothing until something's added", async ({ page, open }) => {
  await open("notes.excalidraw");
  const before = await onScreen(page);
  await page.mouse.move(600, 400);
  await page.keyboard.press("c");
  await page.keyboard.press("r"); // a key Excalidraw acts on, to know the c has been handled
  await expect.poll(() => page.evaluate(() => window.localidraw!.api.getAppState().activeTool.type)).toBe("rectangle");
  expect((await onScreen(page)).map((e) => e.id)).toEqual(before.map((e) => e.id));
});

test("a text is stamped as text, and typing a c into a text types it", async ({ page, open }) => {
  await open("notes.excalidraw");
  await page.keyboard.press("t");
  await page.mouse.click(450, 450);
  await page.keyboard.type("cats");
  await page.keyboard.press("Escape");
  await expect.poll(async () => (await shapes(page)).find((e) => e.type === "text")?.text).toBe("cats");

  await page.mouse.move(650, 250);
  await page.keyboard.press("c");
  await expect.poll(async () => (await shapes(page)).filter((e) => e.type === "text").map((e) => e.text)).toEqual(["cats", "cats"]);
});

test("a labelled shape is stamped with its label", async ({ page, open }) => {
  await open("notes.excalidraw");
  await drawRectangle(page);
  await expect.poll(async () => (await shapes(page)).length).toBe(2);
  const box = (await shapes(page)).find((e) => e.id !== "note")!;
  // Enter on the selected rectangle edits its label.
  await page.evaluate((id) => window.localidraw!.api.updateScene({ appState: { selectedElementIds: { [id]: true } } }), box.id);
  await page.keyboard.press("Enter");
  await page.keyboard.type("Label");
  await page.keyboard.press("Escape");
  await expect.poll(async () => (await shapes(page)).find((e) => e.type === "text")?.containerId).toBe(box.id);

  await page.mouse.move(700, 250);
  await page.keyboard.press("c");
  await expect.poll(async () => (await shapes(page)).length).toBe(5);
  const all = await shapes(page);
  const copy = all.find((e) => e.type === "rectangle" && e.id !== "note" && e.id !== box.id)!;
  const label = all.find((e) => e.type === "text" && e.containerId === copy.id);
  expect(label?.text).toBe("Label");
});
