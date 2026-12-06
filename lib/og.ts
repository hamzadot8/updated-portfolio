import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const colors = { paper: "#fbfaf7", ink: "#1f1d1a", pen: "#2b4fc9", coral: "#e0603f", peach: "#ffd8c8" };

export async function ogFonts() {
  const hand = await readFile(join(process.cwd(), "assets/ShantellSans-SemiBold.ttf"));
  return [{ name: "Shantell Sans", data: hand, weight: 600 as const, style: "normal" as const }];
}
