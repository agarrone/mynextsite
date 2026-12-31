import { playFlaps } from "@/lib/flapSound";

const STEP = 45;
/** Letters of similar widths together, so that they fit in the same cells. */
const alphabets = [
  "abcdeghknopqsuvxyz",
  "fijlrt",
  "mw",
  "ABCDEFGHJKLNOPQRSTUVXYZ",
  "MW",
  "0123456789",
];

type Cell = { element: HTMLElement; alphabet: string; target: number; steps: number };

/** Text of the menu and of the page, in reading order. */
const textNodes = (root: Document) => {
  const nodes: Text[] = [];
  root.querySelectorAll(".site-nav, main").forEach((block) => {
    const walker = root.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      if (node.data.trim() && !node.parentElement?.closest("script, style"))
        nodes.push(node);
    }
  });
  return nodes;
};

const isOnScreen = (node: Text) => {
  const element = node.parentElement;
  if (!element?.checkVisibility()) return false;
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

/** Splits a text into cells that keep the place of the final letters. */
const split = (node: Text) => {
  const cells: Cell[] = [];
  const line = document.createElement("span");

  [...node.data].forEach((letter, index) => {
    const base = letter.normalize("NFD")[0];
    const alphabet = alphabets.find((letters) => letters.includes(base));
    if (!alphabet) {
      line.append(letter);
      return;
    }
    const element = document.createElement("span");
    element.className = "flip-cell";
    element.textContent = letter;
    line.append(element);
    cells.push({
      element,
      alphabet,
      target: alphabet.indexOf(base),
      // The letters stop from left to right, a little unevenly.
      steps: 3 + Math.floor(Math.min(index, 70) / 9) + Math.floor(Math.random() * 4),
    });
  });

  node.replaceWith(line);
  return { cells, restore: () => line.replaceWith(node) };
};

/**
 * Rewrites the page with the text of the same page in the other language,
 * letter by letter, like the split-flap boards of airports. Does nothing when
 * the two pages don't have the same structure.
 */
export async function flipTo(other: Document) {
  const nodes = textNodes(document);
  const texts = textNodes(other).map((node) => node.data);
  if (nodes.length !== texts.length) return;

  nodes.forEach((node, index) => {
    if (node.data !== texts[index]) node.data = texts[index];
  });
  // Texts that are the same in both languages move too.
  const lines = nodes.filter(isOnScreen).map(split);
  let cells = lines.flatMap((line) => line.cells);

  const longest = Math.max(0, ...cells.map(({ steps }) => steps));
  playFlaps(
    Array.from(
      { length: longest },
      (_, step) =>
        cells.filter(({ steps }) => steps > step).length / cells.length,
    ),
    STEP,
  );

  await new Promise<void>((resolve) => {
    const start = performance.now();
    let last = -1;
    const draw = (now: number) => {
      const step = Math.max(0, Math.floor((now - start) / STEP));
      if (step !== last) {
        last = step;
        cells = cells.filter(({ element, alphabet, target, steps }) => {
          const left = steps - step;
          if (left <= 0) {
            element.className = "";
            return false;
          }
          const { length } = alphabet;
          element.dataset.flip =
            alphabet[(((target - left) % length) + length) % length];
          return true;
        });
      }
      if (cells.length) requestAnimationFrame(draw);
      else resolve();
    };
    draw(start);
  });
  lines.forEach((line) => line.restore());
}
