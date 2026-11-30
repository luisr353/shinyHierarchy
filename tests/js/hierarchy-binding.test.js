// Note: ids start with a letter because happy-dom does not decode CSS.escape
// sequences (e.g. "\32 026") in attribute selectors; real browsers do.
import "./setup.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeAll, test, expect } from "bun:test";

let binding;

beforeAll(() => {
  // Minimal Shiny / jQuery stubs so the binding file can register itself.
  globalThis.Shiny = {
    InputBinding: function () {},
    inputBindings: {
      register: function (b) {
        binding = b;
      }
    }
  };
  globalThis.$ = { extend: Object.assign };
  eval(
    readFileSync(
      join(import.meta.dir, "../../inst/www/hierarchy-binding.js"),
      "utf8"
    )
  );
});

afterEach(() => {
  document.body.innerHTML = "";
});

function node(id, label, level, parentId, children) {
  return {
    id: id,
    label: label,
    value: label,
    valueType: "character",
    level: level,
    levelName: ["year", "month"][level - 1],
    levelIndex: level,
    parentId: parentId,
    path: [],
    children: children || []
  };
}

function tree() {
  return [
    node("Y2026", "2026", 1, null, [
      node("Y2026::M10", "10", 2, "Y2026"),
      node("Y2026::M11", "11", 2, "Y2026")
    ])
  ];
}

function setup() {
  const el = document.createElement("div");
  el.id = "h";
  el.className = "shiny-hierarchy-input";
  const treeEl = document.createElement("div");
  treeEl.className = "shiny-hierarchy-tree";
  el.appendChild(treeEl);
  document.body.appendChild(el);
  window.shinyHierarchy.render(el, tree(), {
    levels: ["year", "month"],
    selected: ["Y2026::M10"]
  });
  let calls = 0;
  binding.subscribe(el, function () {
    calls++;
  });
  return { el: el, calls: () => calls };
}

function resolvedIds(el) {
  return binding.getValue(el).resolved.map((n) => n.id);
}

test("tree + selected updates the value and notifies once", () => {
  const { el, calls } = setup();
  binding.receiveMessage(el, {
    tree: tree(),
    levels: ["year", "month"],
    selected: ["Y2026::M11"]
  });
  expect(calls()).toBe(1);
  expect(resolvedIds(el)).toContain("Y2026::M11");
  expect(resolvedIds(el)).not.toContain("Y2026::M10");
});

test("selected alone notifies once (scalar string accepted)", () => {
  const { el, calls } = setup();
  binding.receiveMessage(el, { selected: "Y2026::M11" });
  expect(calls()).toBe(1);
  expect(resolvedIds(el)).toContain("Y2026::M11");
  expect(resolvedIds(el)).not.toContain("Y2026::M10");
});

test("clear notifies once and empties the value", () => {
  const { el, calls } = setup();
  binding.receiveMessage(el, { clear: true });
  expect(calls()).toBe(1);
  expect(resolvedIds(el)).toEqual([]);
});

test("expanded / open alone do not notify", () => {
  const { el, calls } = setup();
  binding.receiveMessage(el, { expanded: ["Y2026"] });
  binding.receiveMessage(el, { open: true });
  binding.receiveMessage(el, { open: false });
  expect(calls()).toBe(0);
});

test("setValue does not notify", () => {
  const { el, calls } = setup();
  binding.setValue(el, ["Y2026::M11"]);
  expect(calls()).toBe(0);
});
