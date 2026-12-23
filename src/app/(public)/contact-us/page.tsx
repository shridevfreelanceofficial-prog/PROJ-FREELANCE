import fs from "fs";
import path from "path";

export default function Page() {
  const htmlPath = path.join(process.cwd(), "public", "assets", "pages", "contact-us.html");
  const bodyHtml = fs.readFileSync(htmlPath, "utf8");
  return (
    <>
      <link rel="stylesheet" href="/assets/css/contact.css?v=33" />
      <link rel="stylesheet" href="/assets/css/responsive.css?v=33" />
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}
