import fs from "fs";
import path from "path";

export default function Page() {
  const htmlPath = path.join(process.cwd(), "public", "assets", "pages", "fine-fragrances.html");
  const bodyHtml = fs.readFileSync(htmlPath, "utf8");
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
}
