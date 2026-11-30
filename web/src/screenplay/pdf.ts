import { PDFDocument, PDFFont, PDFPage, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";

import { Line, PAGE_WIDTH, layOut, layOutTitle } from "@storia/core/screenplay/layout";
import { ScriptBlock } from "@storia/core/screenplay/types";
import { Paper } from "@storia/core/datatypes/Settings";

// The script as a PDF, drawn from the layout in @storia/core: US Letter, 12pt
// Courier Prime at 6 lines an inch, a 1.5in left margin and 1in on the other
// sides, a title page, and each page after the first numbered at its top right.
// On A4 the same 54 lines of 60 characters sit at the same left and top
// margins, so the pages break where Letter's do; the paper's extra length and
// lost width fall to the foot and the right. Scene numbers, when asked for,
// sit in both margins beside a heading's first line.
// It makes the file itself, so every browser gives the same pages, with none of
// a print dialog's headers, footers or scaling.

export type FontFiles = {regular: ArrayBuffer, bold: ArrayBuffer, italic: ArrayBuffer, boldItalic: ArrayBuffer};

const INCH = 72;
const PAGE_SIZES: Record<Paper, [number, number]> = {letter: [8.5 * INCH, 11 * INCH], a4: [595.28, 841.89]};
const LEFT = 1.5 * INCH;
const TOP = 1 * INCH;
const SIZE = 12;
const LEADING = 12;
const CHAR = 7.2; // 10 characters an inch
// from the top of a 12pt line to its baseline
const BASELINE = 9;
// where the 60-character line ends, which the page number and scene numbers keep to
const RIGHT = LEFT + PAGE_WIDTH * CHAR;
// the gap between the line and a scene number in either margin
const SCENE_GAP = 0.375 * INCH;

type Fonts = {regular: PDFFont, bold: PDFFont, italic: PDFFont, boldItalic: PDFFont};

// tabs and other control characters have no glyph in the font
const printable = (text: string) =>
  Array.from(text.replace(/\t/g, "    ")).filter(letter => letter >= " " && letter !== "\u007f").join("");

const fontFor = (fonts: Fonts, line: Line) =>
  line.bold ? (line.italic ? fonts.boldItalic : fonts.bold) : (line.italic ? fonts.italic : fonts.regular);

const drawLine = (page: PDFPage, fonts: Fonts, line: Line, row: number, sceneNumbers = false) => {
  const y = page.getHeight() - TOP - row * LEADING - BASELINE;
  if (sceneNumbers && line.scene !== undefined) {
    const label = String(line.scene);
    const labelWidth = fonts.regular.widthOfTextAtSize(label, SIZE);
    page.drawText(label, {x: LEFT - SCENE_GAP - labelWidth, y, size: SIZE, font: fonts.regular, color: rgb(0, 0, 0)});
    page.drawText(label, {x: RIGHT + SCENE_GAP, y, size: SIZE, font: fonts.regular, color: rgb(0, 0, 0)});
  }
  const text = printable(line.text);
  if (text === "") return;
  const font = fontFor(fonts, line);
  const width = font.widthOfTextAtSize(text, SIZE);
  const start = LEFT + line.indent * CHAR;
  const x = line.align === "right" ? start + line.width * CHAR - width
    : line.align === "center" ? start + (line.width * CHAR - width) / 2
    : start;
  page.drawText(text, {x, y, size: SIZE, font, color: rgb(0, 0, 0)});
  if (line.underline) {
    page.drawLine({start: {x, y: y - 1.5}, end: {x: x + width, y: y - 1.5}, thickness: 0.75, color: rgb(0, 0, 0)});
  }
};

export type PdfScript = {blocks: ScriptBlock[], title: string, author?: string, paper?: Paper, sceneNumbers?: boolean};

export const scriptPdf = async (
  {blocks, title, author, paper = "letter", sceneNumbers = false}: PdfScript,
  files: FontFiles,
): Promise<Uint8Array> => {
  const size = PAGE_SIZES[paper];
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const [regular, bold, italic, boldItalic] = await Promise.all(
    [files.regular, files.bold, files.italic, files.boldItalic].map(file => pdf.embedFont(file, {subset: true})),
  );
  const fonts = {regular, bold, italic, boldItalic};

  pdf.setTitle(title.trim() || "Untitled");
  if (author?.trim()) pdf.setAuthor(author.trim());
  pdf.setCreator("Storia");
  pdf.setProducer("Storia");

  const titlePage = pdf.addPage(size);
  layOutTitle(title, author).forEach((line, row) => line && drawLine(titlePage, fonts, line, row));

  for (const {number, lines} of layOut(blocks)) {
    const page = pdf.addPage(size);
    // the first page goes unnumbered, as a screenplay's does
    if (number > 1) {
      const label = number + ".";
      const x = RIGHT - regular.widthOfTextAtSize(label, SIZE);
      page.drawText(label, {x, y: size[1] - 0.5 * INCH - BASELINE, size: SIZE, font: regular, color: rgb(0, 0, 0)});
    }
    lines.forEach((line, row) => line && drawLine(page, fonts, line, row, sceneNumbers));
  }

  return pdf.save();
};
