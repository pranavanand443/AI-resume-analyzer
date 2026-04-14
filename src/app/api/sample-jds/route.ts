import { promises as fs } from "fs";
import path from "path";

import { NextResponse } from "next/server";

export async function GET() {
  const dir = path.join(process.cwd(), "public", "samples", "jds");
  const files = await fs.readdir(dir);
  const payload = await Promise.all(
    files.filter((file) => file.endsWith(".txt")).map(async (file) => {
      const content = await fs.readFile(path.join(dir, file), "utf-8");
      return {
        id: file,
        title: file.replace(/\.txt$/, "").replace(/-/g, " "),
        content
      };
    })
  );

  return NextResponse.json(payload);
}
