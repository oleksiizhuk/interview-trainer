// Пиксельные спрайты карты лекций — перенесены из своего проекта mail-hub
// (web/src/components/sprites.tsx). Одна единица viewBox = один пиксель.
import type { CSSProperties, ReactNode } from "react";

type Rect = [x: number, y: number, w: number, h: number, fill: string];

function Sprite({
  w,
  h,
  scale = 4,
  rects,
  label,
  children,
  className,
}: {
  w: number;
  h: number;
  scale?: number;
  rects: Rect[];
  label?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <svg
      className={`pixel ${className ?? ''}`}
      width={w * scale}
      height={h * scale}
      viewBox={`0 0 ${w} ${h}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {rects.map(([x, y, rw, rh, fill], i) => (
        <rect key={i} x={x} y={y} width={rw} height={rh} fill={fill} />
      ))}
      {children}
    </svg>
  );
}

function rectGroup(className: string, rects: Rect[]) {
  return (
    <g className={className}>
      {rects.map(([x, y, w, h, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </g>
  );
}

function windowRects(
  panes: [x: number, y: number, w: number, h: number][],
  unlit: number[] = [],
  lit = 0,
) {
  return panes.map(([x, y, w, h], i) => (
    <rect
      key={`window-${i}`}
      className={
        i < lit
          ? 'sprite-window sprite-window--lit'
          : unlit.includes(i)
            ? 'sprite-window sprite-window--unlit'
            : 'sprite-window'
      }
      x={x}
      y={y}
      width={w}
      height={h}
      fill="#9ec9f0"
    />
  ));
}

const INK = '#2a2335';

const SKIN = '#f1c27d';

export function ServerIcon({ scale = 4 }: { scale?: number }) {
  const rects: Rect[] = [[0, 0, 12, 15, INK]];
  for (const y of [1, 5, 9]) {
    rects.push(
      [1, y, 10, 3, '#8d93a1'],
      [2, y + 1, 5, 1, '#646a79'],
      [8, y + 1, 1, 1, '#3fa34d'],
      [10, y + 1, 1, 1, '#e8a33d'],
    );
  }
  rects.push([1, 13, 10, 1, '#646a79']);
  return (
    <Sprite
      w={12}
      h={15}
      scale={scale}
      rects={rects}
      className="sprite-blink"
    />
  );
}

export function DatabaseIcon({ scale = 4 }: { scale?: number }) {
  const rects: Rect[] = [];
  for (const y of [0, 5, 10]) {
    rects.push(
      [1, y, 10, 1, INK],
      [0, y + 1, 12, 3, INK],
      [1, y + 1, 10, 3, '#3f9d8f'],
      [1, y + 1, 10, 1, '#6cc4b5'],
      [1, y + 4, 10, 1, INK],
    );
  }
  return <Sprite w={12} h={15} scale={scale} rects={rects} />;
}

export function ArchiveIcon({ scale = 4 }: { scale?: number }) {
  const books = ['#d8483e', '#3f7fd8', '#e8a33d', '#3fa34d', '#9b59b6'];
  const rects: Rect[] = [
    [2, 0, 12, 1, INK],
    [1, 1, 14, 2, '#84522a'],
    [0, 3, 16, 1, INK],
    [1, 4, 14, 11, INK],
    [2, 5, 12, 9, '#fff5d8'],
  ];
  for (const y of [5, 9]) {
    books.forEach((c, i) => rects.push([3 + i * 2, y, 1, 3, c]));
    rects.push([2, y + 3, 12, 1, '#b5763d']);
  }
  return <Sprite w={16} h={15} scale={scale} rects={rects} />;
}

export function ChecksIcon({ scale = 4 }: { scale?: number }) {
  const rects: Rect[] = [
    [0, 0, 12, 13, INK],
    [1, 1, 10, 11, '#fff5d8'],
    [4, 0, 4, 2, '#8d93a1'],
  ];
  for (const y of [3, 6, 9]) {
    rects.push(
      [2, y + 1, 1, 1, '#3fa34d'],
      [3, y + 2, 1, 1, '#3fa34d'],
      [4, y, 1, 2, '#3fa34d'],
      [6, y + 1, 4, 1, '#8d93a1'],
    );
  }
  rects.push([5, 13, 2, 2, INK]);
  return <Sprite w={12} h={15} scale={scale} rects={rects} />;
}

export function HelperIcon({ scale = 4 }: { scale?: number }) {
  return (
    <Sprite
      w={12}
      h={15}
      scale={scale}
      className="sprite-blink"
      rects={[
        [5, 0, 2, 1, '#e8a33d'],
        [5, 1, 2, 2, INK],
        [1, 3, 10, 6, INK],
        [2, 4, 8, 4, '#d9a07a'],
        [3, 5, 2, 2, INK],
        [7, 5, 2, 2, INK],
        [3, 5, 1, 1, '#fff5d8'],
        [7, 5, 1, 1, '#fff5d8'],
        [0, 5, 1, 2, INK],
        [11, 5, 1, 2, INK],
        [2, 9, 8, 5, INK],
        [3, 10, 6, 3, '#c97a4f'],
        [5, 11, 2, 1, '#fff5d8'],
        [3, 14, 2, 1, INK],
        [7, 14, 2, 1, INK],
      ]}
    />
  );
}

export function TowerIcon({ scale = 4 }: { scale?: number }) {
  return (
    <Sprite
      w={12}
      h={16}
      scale={scale}
      rects={[
        [5, 0, 1, 3, INK],
        [6, 0, 4, 2, '#e8a33d'],
        [2, 3, 8, 1, INK],
        [1, 4, 10, 12, INK],
        [2, 4, 8, 11, '#8d93a1'],
        [3, 6, 6, 4, '#fff5d8'],
        [3, 6, 6, 1, INK],
        [4, 7, 1, 1, INK],
        [7, 7, 1, 1, INK],
        [5, 8, 2, 1, INK],
        [4, 12, 4, 4, '#84522a'],
      ]}
    />
  );
}

export function ClockIcon({ scale = 4 }: { scale?: number }) {
  return (
    <Sprite
      w={12}
      h={12}
      scale={scale}
      rects={[
        [0, 0, 3, 2, INK],
        [9, 0, 3, 2, INK],
        [2, 1, 8, 10, INK],
        [1, 3, 10, 6, INK],
        [3, 2, 6, 8, '#fff5d8'],
        [2, 4, 8, 4, '#fff5d8'],
        [5, 3, 1, 3, INK],
        [6, 5, 2, 1, INK],
        [2, 11, 1, 1, INK],
        [9, 11, 1, 1, INK],
      ]}
    />
  );
}

export function BrowserDesk({ scale = 5 }: { scale?: number }) {
  const shirt = '#d8483e';
  const hair = '#84522a';
  return (
    <Sprite
      w={18}
      h={16}
      scale={scale}
      rects={[
        // head and shoulders behind the monitor
        [6, 0, 6, 1, hair],
        [6, 1, 6, 2, SKIN],
        [5, 1, 1, 2, hair],
        [12, 1, 1, 2, hair],
        [7, 2, 1, 1, INK],
        [10, 2, 1, 1, INK],
        [1, 6, 1, 4, shirt],
        [16, 6, 1, 4, shirt],
        // the monitor
        [2, 3, 14, 9, INK],
        [8, 12, 2, 1, INK],
        // the desk, the chair under it, keyboard, mouse, hands, a cup
        [0, 13, 18, 1, DESK],
        [1, 14, 1, 2, DESK],
        [16, 14, 1, 2, DESK],
        [6, 14, 6, 1, '#646a79'],
        [8, 15, 2, 1, '#646a79'],
        [4, 12, 3, 1, KEYS],
        [13, 12, 1, 1, KEYS],
        [5, 12, 1, 1, SKIN],
        [12, 12, 1, 1, SKIN],
        [16, 12, 1, 1, '#ffffff'],
      ]}
    >
      {rectGroup('browser-screen', [
        [3, 4, 12, 4, '#bfe3ff'],
        [13, 4, 1, 1, '#f5e663'],
        [3, 8, 12, 3, '#7cc84f'],
        [3, 9, 12, 1, '#f2dc9b'],
        [4, 5, 3, 1, '#d8483e'],
        [4, 6, 3, 2, '#fff5d8'],
        [5, 7, 1, 1, DESK],
        [9, 5, 3, 1, '#3f7fd8'],
        [9, 6, 3, 2, '#fff5d8'],
        [10, 7, 1, 1, DESK],
        [13, 6, 1, 2, '#3f8f3a'],
      ])}
    </Sprite>
  );
}

export function ChatHelperIcon({ scale = 2 }: { scale?: number }) {
  return (
    <Sprite
      w={14}
      h={13}
      scale={scale}
      rects={[
        [2, 1, 10, 1, INK],
        [1, 2, 1, 7, INK],
        [12, 2, 1, 7, INK],
        [2, 9, 10, 1, INK],
        [2, 2, 10, 7, '#fff5d8'],
        [2, 8, 10, 1, '#ecdcae'],
        [4, 4, 2, 2, INK],
        [8, 4, 2, 2, INK],
        [4, 4, 1, 1, '#5b8def'],
        [8, 4, 1, 1, '#5b8def'],
        [4, 7, 1, 1, INK],
        [9, 7, 1, 1, INK],
        [5, 8, 4, 1, INK],
        [3, 10, 3, 1, INK],
        [3, 11, 2, 1, INK],
        [3, 12, 1, 1, INK],
        [4, 10, 1, 1, '#fff5d8'],
        [12, 0, 1, 1, '#e8a33d'],
        [13, 1, 1, 1, '#e8a33d'],
        [11, 1, 1, 1, '#e8a33d'],
      ]}
    />
  );
}
/* ---------- Town streets: homes, a crossroad, cars, kids and a park (TownStreets) ---------- */

export function MailboxHouse({
  scale = 5,
  roof = '#c4543f',
  lit = 0,
}: {
  scale?: number;
  roof?: string;
  lit?: number;
}) {
  const floor = '#d79a5b';
  const plank = '#c4854a';
  return (
    <Sprite
      w={28}
      h={22}
      scale={scale}
      rects={[
        [0, 0, 28, 22, INK],
        [1, 1, 26, 20, '#8d93a1'],
        [1, 1, 26, 2, roof],
        [2, 3, 24, 17, floor],
        [2, 6, 24, 1, plank],
        [2, 10, 24, 1, plank],
        [2, 14, 24, 1, plank],
        [2, 18, 24, 1, plank],
        // inner wall with a doorway
        [14, 3, 1, 7, '#646a79'],
        [14, 13, 1, 7, '#646a79'],
        // desk with letters
        [4, 5, 7, 3, '#84522a'],
        [5, 5, 2, 1, '#fff5d8'],
        [8, 6, 2, 1, '#fff5d8'],
        [6, 9, 3, 2, '#5b8def'],
        // shelf with folders
        [17, 4, 8, 2, '#84522a'],
        [17, 4, 1, 1, '#d8483e'],
        [19, 4, 1, 1, '#3fa34d'],
        [21, 4, 1, 1, '#e8a33d'],
        [23, 4, 1, 1, '#5b8def'],
        // sorting crates
        [17, 12, 3, 3, '#b5763d'],
        [21, 12, 3, 3, '#b5763d'],
        [18, 13, 1, 1, '#fff5d8'],
        [22, 13, 1, 1, '#fff5d8'],
        // rug and plant
        [5, 14, 6, 4, '#3f7fd8'],
        [6, 15, 4, 2, '#5b8def'],
        [24, 17, 2, 2, '#3f8f3a'],
        // door
        [12, 20, 4, 2, '#5a3519'],
      ]}
    >
      {windowRects(
        [
          [4, 20, 3, 1],
          [20, 20, 3, 1],
          [1, 8, 1, 3],
          [26, 8, 1, 3],
          [1, 14, 1, 3],
          [26, 14, 1, 3],
        ],
        [5],
        lit,
      )}
    </Sprite>
  );
}

export function Guard({
  scale = 4,
  facing = 'right',
}: {
  scale?: number;
  facing?: 'left' | 'right';
}) {
  const steel = '#b9c0cc';
  const steelDark = '#7c8291';
  const rects: Rect[] = [
    // spear
    [8, 0, 1, 2, steel],
    [7, 1, 3, 1, steel],
    [8, 2, 1, 15, '#84522a'],
    // helmet and face
    [2, 1, 5, 2, steel],
    [1, 3, 7, 1, steelDark],
    [2, 4, 5, 3, SKIN],
    [3, 5, 1, 1, INK],
    [5, 5, 1, 1, INK],
    // armour and tabard
    [1, 7, 7, 1, steelDark],
    [1, 8, 7, 5, steel],
    [3, 8, 3, 5, '#3f7fd8'],
    [4, 9, 1, 2, '#f5e663'],
    [7, 9, 1, 2, SKIN],
    // legs and boots
    [2, 13, 2, 3, '#3b3248'],
    [5, 13, 2, 3, '#3b3248'],
    [1, 16, 3, 1, INK],
    [5, 16, 3, 1, INK],
  ];
  return (
    <svg
      className="pixel"
      width={10 * scale}
      height={17 * scale}
      viewBox="0 0 10 17"
      aria-hidden
      style={facing === 'left' ? { transform: 'scaleX(-1)' } : undefined}
    >
      {rects.map(([x, y, w, h, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </svg>
  );
}

export function MagnifierIcon({ scale = 2 }: { scale?: number }) {
  const rim = '#e8b93c';
  const glass = '#bfe3ff';
  const handle = '#84522a';
  return (
    <Sprite
      w={10}
      h={10}
      scale={scale}
      rects={[
        [2, 0, 3, 1, INK],
        [1, 1, 1, 1, INK],
        [5, 1, 1, 1, INK],
        [0, 2, 1, 3, INK],
        [6, 2, 1, 3, INK],
        [1, 5, 1, 1, INK],
        [5, 5, 1, 1, INK],
        [2, 6, 3, 1, INK],
        [2, 1, 3, 1, rim],
        [1, 2, 1, 3, rim],
        [5, 2, 1, 3, rim],
        [2, 5, 3, 1, rim],
        [2, 2, 3, 3, glass],
        [2, 2, 1, 1, '#ffffff'],
        [6, 6, 2, 2, INK],
        [7, 7, 2, 2, INK],
        [8, 8, 2, 2, INK],
        [6, 6, 1, 1, handle],
        [7, 7, 1, 1, handle],
        [8, 8, 1, 1, handle],
      ]}
    />
  );
}

export function UnsubscribeIcon({ scale = 2 }: { scale?: number }) {
  return (
    <Sprite
      w={14}
      h={12}
      scale={scale}
      rects={[
        [1, 2, 12, 1, INK],
        [0, 3, 1, 8, INK],
        [13, 3, 1, 8, INK],
        [1, 11, 12, 1, INK],
        [1, 3, 12, 8, '#fff5d8'],
        [1, 10, 12, 1, '#ecdcae'],
        // The flap.
        [1, 3, 1, 1, INK],
        [2, 4, 1, 1, INK],
        [3, 5, 1, 1, INK],
        [4, 6, 1, 1, INK],
        [5, 7, 4, 1, INK],
        [9, 6, 1, 1, INK],
        [10, 5, 1, 1, INK],
        [11, 4, 1, 1, INK],
        [12, 3, 1, 1, INK],
        // The badge: a white cross on red.
        [9, 0, 5, 5, '#d8483e'],
        [10, 1, 1, 1, '#fff5d8'],
        [12, 1, 1, 1, '#fff5d8'],
        [11, 2, 1, 1, '#fff5d8'],
        [10, 3, 1, 1, '#fff5d8'],
        [12, 3, 1, 1, '#fff5d8'],
      ]}
    />
  );
}

export function NoiseSieve({ scale = 4 }: { scale?: number }) {
  const rects: Rect[] = [
    // Three letters falling in; the middle one is a gold "promo".
    [1, 0, 3, 3, INK],
    [2, 1, 1, 2, '#fff5d8'],
    [6, 1, 3, 2, '#e8a33d'],
    [10, 0, 3, 3, INK],
    [11, 1, 1, 2, '#fff5d8'],
    // The rim and the mesh.
    [0, 3, 14, 1, INK],
    [1, 4, 12, 1, '#b5763d'],
    [1, 5, 12, 1, INK],
    [2, 6, 10, 1, INK],
    [3, 7, 8, 1, INK],
    // One useful letter drops through.
    [6, 9, 2, 2, '#fff5d8'],
  ];
  for (let x = 2; x < 13; x += 2) rects.push([x, 5, 1, 1, '#8d93a1']);
  return <Sprite w={14} h={11} scale={scale} rects={rects} />;
}

const CODE = '#5fe36b';

const CODE_DIM = '#3aa64a';

const SCREEN = '#16241c';

const SCREEN_OFF = '#0b100d';

const DESK = '#84522a';

const KEYS = '#8d93a1';

type Coder = {
  shirt: string;
  hair: string;
  skin: string;
  cup?: boolean;
  /** Keeps coding when night falls; the others pack up and leave. */
  late?: boolean;
};

const CODERS: Coder[] = [
  { shirt: '#3f7fd8', hair: '#5a3519', skin: '#f1c27d', cup: true },
  { shirt: '#d8483e', hair: '#2a2335', skin: '#d9a066' },
  { shirt: '#3fa34d', hair: '#e8c15a', skin: '#f8d9b9', late: true },
  { shirt: '#8a5cc4', hair: '#84522a', skin: '#a86b3c' },
  { shirt: '#e8a33d', hair: '#d9692b', skin: '#f1c27d', cup: true },
  { shirt: '#3f9d8f', hair: '#2a2335', skin: '#6e4424' },
  { shirt: '#d8483e', hair: '#b8b8c4', skin: '#f8d9b9', cup: true },
  { shirt: '#3f7fd8', hair: '#e8c15a', skin: '#d9a066' },
  { shirt: '#8a5cc4', hair: '#5a3519', skin: '#f1c27d', late: true },
  { shirt: '#3fa34d', hair: '#84522a', skin: '#a86b3c' },
];

function coderAt(c: Coder, i: number, x: number, y: number) {
  const line = 1 + (i % 2);
  return (
    <g
      key={i}
      className={`dev-coder ${c.late ? 'dev-coder--late' : 'dev-coder--leaves'}`}
      style={{ '--coder': i } as CSSProperties}
    >
      {rectGroup('dev-coder__walk', [
        [x, y, 5, 1, c.hair],
        [x, y + 1, 5, 2, c.skin],
        [x, y + 1, 1, 1, c.hair],
        [x + 4, y + 1, 1, 1, c.hair],
        [x + 1, y + 2, 1, 1, INK],
        [x + 3, y + 2, 1, 1, INK],
        [x - 1, y + 3, 1, 3, c.shirt],
        [x + 5, y + 3, 1, 3, c.shirt],
      ])}
      {rectGroup('', [
        [x, y + 3, 5, 4, INK],
        [x - 1, y + 7, 7, 1, DESK],
        [x - 1, y + 8, 1, 1, DESK],
        [x + 5, y + 8, 1, 1, DESK],
        [x + 1, y + 7, 3, 1, KEYS],
        ...(c.cup ? ([[x + 5, y + 6, 1, 1, '#ffffff']] as Rect[]) : []),
      ])}
      {rectGroup('dev-screen', [
        [x + 1, y + 4, 3, 2, SCREEN],
        [x + 1, y + 4, line + 1, 1, CODE],
        [x + 2, y + 5, 3 - line, 1, CODE_DIM],
      ])}
      {rectGroup('dev-screen__off', [[x + 1, y + 4, 3, 2, SCREEN_OFF]])}
      <g className="dev-coder__walk">
        <g className="dev-hands">
          {rectGroup('dev-hands__frame dev-hands__frame--a', [
            [x, y + 7, 1, 1, c.skin],
            [x + 4, y + 7, 1, 1, c.skin],
          ])}
          {rectGroup('dev-hands__frame dev-hands__frame--b', [
            [x + 1, y + 6, 1, 1, c.skin],
            [x + 3, y + 7, 1, 1, c.skin],
          ])}
        </g>
      </g>
    </g>
  );
}

export function DevOffice({ scale = 3 }: { scale?: number }) {
  const lead: Coder = { shirt: '#3fa34d', hair: '#2a2335', skin: '#f1c27d' };
  return (
    <Sprite
      w={38}
      h={37}
      scale={scale}
      className="dev-office"
      rects={[
        // roof
        [5, 0, 28, 1, INK],
        [3, 1, 32, 1, INK],
        [5, 1, 28, 1, '#3f7fd8'],
        [1, 2, 36, 1, INK],
        [3, 2, 32, 1, '#3f7fd8'],
        [0, 3, 38, 1, INK],
        // walls, the upstairs room, the floor between, the ground floor
        [0, 4, 38, 33, INK],
        [1, 4, 36, 19, '#fff5d8'],
        [1, 23, 36, 1, DESK],
        [1, 24, 36, 12, '#f2dc9b'],
        // ground floor: the door, a window, a plant
        [3, 27, 5, 9, DESK],
        [6, 31, 1, 1, '#e8a33d'],
        [29, 25, 5, 4, INK],
        [30, 26, 3, 2, '#bfe3ff'],
        [31, 29, 3, 1, '#5fb34e'],
        [30, 30, 5, 3, '#3f8f3a'],
        [31, 33, 3, 3, '#c4543f'],
        // the lead developer: head and shoulders behind a wide monitor
        [16, 25, 7, 1, lead.hair],
        [16, 26, 7, 2, lead.skin],
        [17, 26, 2, 1, INK],
        [20, 26, 2, 1, INK],
        [19, 26, 1, 1, '#646a79'],
        [14, 28, 2, 4, lead.shirt],
        [23, 28, 2, 4, lead.shirt],
        [15, 28, 9, 5, INK],
        [12, 33, 16, 1, DESK],
        [12, 34, 1, 2, DESK],
        [27, 34, 1, 2, DESK],
        [17, 33, 5, 1, KEYS],
        [25, 32, 2, 1, '#ffffff'],
      ]}
    >
      {CODERS.map((c, i) => coderAt(c, i, 3 + (i % 5) * 7, i < 5 ? 5 : 14))}
      <g
        className="dev-coder dev-coder--lead"
        style={{ '--coder': 10 } as CSSProperties}
      >
        {rectGroup('dev-screen', [
          [16, 29, 7, 3, SCREEN],
          [16, 29, 4, 1, CODE],
          [17, 30, 5, 1, CODE_DIM],
          [16, 31, 3, 1, CODE],
        ])}
        <g className="dev-hands">
          {rectGroup('dev-hands__frame dev-hands__frame--a', [
            [16, 33, 1, 1, lead.skin],
            [22, 33, 1, 1, lead.skin],
          ])}
          {rectGroup('dev-hands__frame dev-hands__frame--b', [
            [17, 32, 1, 1, lead.skin],
            [21, 33, 1, 1, lead.skin],
          ])}
        </g>
      </g>
    </Sprite>
  );
}
