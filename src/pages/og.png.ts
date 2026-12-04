import { readFile } from "node:fs/promises";
import type { APIRoute } from "astro";
import satori from "satori";
import sharp from "sharp";
import { site } from "../data/content";

const WIDTH = 1200;
const HEIGHT = 630;
const INSET = 80;
const PAD = 56;
const PAGE = "#0c0c0c";
const FG = "#f3f4f6";
const MUTED = "#99a1af";
const LINE = "rgba(255, 255, 255, 0.1)";
const MARK = "rgba(255, 255, 255, 0.3)";

type Node = { type: string; props: Record<string, unknown> };
const h = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  props?: Record<string, unknown>,
): Node => ({ type, props: { style, children, ...props } });

const font = (path: string) => readFile(`node_modules/${path}`);

const rule = (style: Record<string, unknown>) =>
  h("div", { position: "absolute", backgroundColor: LINE, ...style });

const mark = (x: number, y: number) =>
  h(
    "div",
    {
      position: "absolute",
      left: x - 4,
      top: y - 4,
      width: 9,
      height: 9,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    [
      h("div", { position: "absolute", width: 9, height: 1, backgroundColor: MARK }),
      h("div", { position: "absolute", width: 1, height: 9, backgroundColor: MARK }),
    ],
  );

export const GET: APIRoute = async ({ site: url }) => {
  const [calSans, geist, avatar] = await Promise.all([
    font("@fontsource/cal-sans/files/cal-sans-latin-400-normal.woff"),
    font("@fontsource/geist/files/geist-latin-400-normal.woff"),
    readFile("src/assets/avatar.jpg"),
  ]);
  const right = WIDTH - INSET;
  const bottom = HEIGHT - INSET;

  const svg = await satori(
    h(
      "div",
      { width: WIDTH, height: HEIGHT, display: "flex", backgroundColor: PAGE, fontFamily: "Geist" },
      [
        rule({ left: INSET, top: 0, width: 1, height: HEIGHT }),
        rule({ left: right, top: 0, width: 1, height: HEIGHT }),
        rule({ left: 0, top: INSET, width: WIDTH, height: 1 }),
        rule({ left: 0, top: bottom, width: WIDTH, height: 1 }),
        mark(INSET, INSET),
        mark(right, INSET),
        mark(INSET, bottom),
        mark(right, bottom),
        h(
          "div",
          {
            position: "absolute",
            left: INSET + PAD,
            top: INSET + PAD,
            width: right - INSET - 2 * PAD,
            height: bottom - INSET - 2 * PAD,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          },
          [
            h(
              "img",
              { width: 128, height: 128, borderRadius: 9999, border: `1px solid ${LINE}` },
              undefined,
              {
                src: `data:image/jpeg;base64,${avatar.toString("base64")}`,
              },
            ),
            h("div", { display: "flex", flexDirection: "column" }, [
              h(
                "div",
                { fontFamily: "Cal Sans", fontSize: 68, color: FG, lineHeight: 1.1 },
                site.name,
              ),
              h("div", { fontSize: 34, color: MUTED, marginTop: 16 }, site.jobTitle),
            ]),
          ],
        ),
        h(
          "div",
          { position: "absolute", right: INSET + 24, top: INSET - 40, fontSize: 22, color: MUTED },
          url!.host,
        ),
      ],
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: "Cal Sans", data: calSans, weight: 400 },
        { name: "Geist", data: geist, weight: 400 },
      ],
    },
  );
  return new Response(await sharp(Buffer.from(svg)).png().toBuffer(), {
    headers: { "Content-Type": "image/png" },
  });
};
