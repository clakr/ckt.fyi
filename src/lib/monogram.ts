import { readFile } from "node:fs/promises";
import satori from "satori";
import sharp from "sharp";

const SIZE = 180;
const DARK = "#0c0c0c";
const LIGHT = "#f3f4f6";
const BG = "#000001";
const FG = "#000002";

const render = async (radius: number, bg: string, fg: string) =>
  satori(
    {
      type: "div",
      props: {
        style: {
          width: SIZE,
          height: SIZE,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: bg,
          borderRadius: radius,
          color: fg,
          fontFamily: "Cal Sans",
          fontSize: 96,
          letterSpacing: -2,
        },
        children: "CT",
      },
    },
    {
      width: SIZE,
      height: SIZE,
      fonts: [
        {
          name: "Cal Sans",
          data: await readFile(
            "node_modules/@fontsource/cal-sans/files/cal-sans-latin-400-normal.woff",
          ),
          weight: 400,
        },
      ],
    },
  );

export const themedSvg = async () =>
  (await render(36, BG, FG))
    .replaceAll(`fill="${BG}"`, 'class="bg"')
    .replaceAll(`fill="${FG}"`, 'class="fg"')
    .replace(
      "</svg>",
      `<style>.bg{fill:${DARK}}.fg{fill:${LIGHT}}@media (prefers-color-scheme:dark){.bg{fill:${LIGHT}}.fg{fill:${DARK}}}</style></svg>`,
    );

export const png = async (size: number, radius: number) =>
  sharp(Buffer.from(await render(radius, DARK, LIGHT)))
    .resize(size)
    .png()
    .toBuffer();
