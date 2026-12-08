import { readFile } from "fs/promises";
import path from "path";

export async function getProjectDocumentation(
  filename: string,
): Promise<string | null> {
  try {
    const filePath = path.join(process.cwd(), "content", filename);
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}
