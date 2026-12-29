import type { Gaze } from "@/components/useGaze";

/**
 * Pupils drawn over the frog image, in the pixels of the image (255 × 235).
 * The frog is pixel art: each eye is described cell by cell, "#" being a cell
 * the pupil may cover.
 */
type Eye = {
  left: number;
  top: number;
  cells: string[];
  /** Where the image has its own pupil, painted over in the eye colour. */
  painted: { x: number; y: number; width: number; height: number };
  /** Column of the pupil when looking left, straight ahead and right. */
  columns: number[];
  pupilWidth: number;
};

const CELL = 4.06;
const PUPIL_HEIGHT = 2;

const sideEye: Eye = {
  left: 87,
  top: 40,
  cells: ["..#", ".##", "###", "###", ".#."],
  painted: { x: 0, y: 1.95, width: 2, height: 2.1 },
  columns: [0, 0, 0, 1, 1],
  pupilWidth: 2,
};

const frontEye: Eye = {
  left: 144,
  top: 44,
  cells: ["..###.", ".#####", "######", "######", "######", ".####."],
  painted: { x: 0.9, y: 1.8, width: 4.05, height: 2.6 },
  columns: [0, 1, 1, 2, 3],
  pupilWidth: 3,
};

/** On hover the frog raises an eyelid, which hides the top of that eye. */
const raisedLidEye: Eye = {
  ...frontEye,
  cells: ["......", "..####", ...frontEye.cells.slice(2)],
  painted: { x: 2.9, y: 1.8, width: 2.05, height: 2.4 },
};

/** One single shape, so that no line shows between two cells. */
const pupilPath = (eye: Eye, gaze: Gaze) => {
  const column = eye.columns[gaze.x + 2];
  const row = 2 + gaze.y;
  let path = "";
  for (let y = row; y < row + PUPIL_HEIGHT; y++) {
    for (let x = column; x < column + eye.pupilWidth; x++) {
      if (eye.cells[y]?.[x] === "#") path += `M${x} ${y}h1v1h-1z`;
    }
  }
  return path;
};

export default function FrogEyes({
  gaze,
  raisedLid,
}: {
  gaze: Gaze;
  raisedLid: boolean;
}) {
  return (
    <svg
      viewBox="0 0 255 235"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {[sideEye, raisedLid ? raisedLidEye : frontEye].map((eye) => (
        <g
          key={eye.left}
          transform={`translate(${eye.left} ${eye.top}) scale(${CELL})`}
        >
          <rect {...eye.painted} fill="#f7f2b4" />
          <path d={pupilPath(eye, gaze)} fill="#121212" />
        </g>
      ))}
    </svg>
  );
}
