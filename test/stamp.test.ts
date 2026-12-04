import { test } from "node:test";
import assert from "node:assert/strict";
import { offsetTo, stamp, stampable, type Stampable } from "../web/stamp.ts";

type El = Stampable & { version?: number; index?: string | null; text?: string };
const el = (id: string, more: Partial<El> = {}): El =>
  ({ id, type: "rectangle", x: 0, y: 0, isDeleted: false, groupIds: [], frameId: null, boundElements: null, version: 3, index: id, ...more });

test("the ids added last are stamped, in the canvas's order, unless they've been deleted since", () => {
  const scene = [el("a"), el("b"), el("c"), el("gone", { isDeleted: true })];
  assert.deepEqual(stampable(scene, ["c", "a", "gone"]).map((e) => e.id), ["a", "c"]);
  assert.deepEqual(stampable(scene, ["gone"]), []);
  assert.deepEqual(stampable(scene, []), []);
});

test("a shape brings its label, and a label added to a shape brings the shape", () => {
  const scene = [
    el("box", { boundElements: [{ id: "label", type: "text" }, { id: "arrow", type: "arrow" }] }),
    el("label", { type: "text", containerId: "box" }),
    el("arrow", { type: "arrow" }),
  ];
  assert.deepEqual(stampable(scene, ["box"]).map((e) => e.id), ["box", "label"]);
  assert.deepEqual(stampable(scene, ["label"]).map((e) => e.id), ["box", "label"]);
});

test("copies are new elements, moved, at version 1 and with no place in the stack yet", () => {
  const [copy] = stamp([el("a", { x: 10, y: 20 })], 5, -5, 1234);
  assert.notEqual(copy.id, "a");
  assert.equal(copy.x, 15);
  assert.equal(copy.y, 15);
  assert.equal(copy.version, 1);
  assert.equal(copy.index, null);
  assert.equal((copy as any).updated, 1234);
  assert.equal(copy.type, "rectangle");
});

test("links between the copies point at the copies; links to anything else are dropped", () => {
  const box = el("box", { groupIds: ["g"], frameId: "frame", boundElements: [{ id: "label", type: "text" }, { id: "other-arrow", type: "arrow" }] });
  const label = el("label", { type: "text", groupIds: ["g"], frameId: "frame", containerId: "box", text: "Hi" });
  const arrow = el("arrow", { type: "arrow", startBinding: { elementId: "box" }, endBinding: { elementId: "elsewhere" } });
  const [b, l, a] = stamp([box, label, arrow], 0, 0);
  assert.deepEqual(b.boundElements, [{ id: l.id, type: "text" }]);
  assert.equal(l.containerId, b.id);
  assert.equal(l.text, "Hi");
  assert.deepEqual(a.startBinding, { elementId: b.id });
  assert.equal(a.endBinding, null);
  assert.equal(b.frameId, null, "the frame wasn't copied");
  assert.equal(b.groupIds.length, 1);
  assert.notEqual(b.groupIds[0], "g", "a new group");
  assert.deepEqual(l.groupIds, b.groupIds, "the same new group");
  assert.ok(!("containerId" in b), "fields an element doesn't have aren't added");
});

test("the originals aren't changed, and two stamps make different ids", () => {
  const original = el("a", { groupIds: ["g"] });
  const frozen = JSON.stringify(original);
  const [one] = stamp([original], 1, 1);
  const [two] = stamp([original], 1, 1);
  assert.equal(JSON.stringify(original), frozen);
  assert.notEqual(one.id, two.id);
  assert.notEqual(one.groupIds[0], two.groupIds[0]);
});

test("the offset centres the bounds on the point, snapping the top left to the grid when there is one", () => {
  assert.deepEqual(offsetTo([0, 0, 100, 50], { x: 300, y: 300 }, null), { dx: 250, dy: 275 });
  assert.deepEqual(offsetTo([0, 0, 100, 50], { x: 307, y: 291 }, 20), { dx: 260, dy: 260 });
});
