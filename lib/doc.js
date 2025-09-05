import fs from "fs";
import matter from "gray-matter";
import path from "path";
import { remark } from "remark";
import html from "remark-html";

const docsDirectory = path.join(process.cwd(), "docs");

export function getDocuments() {
    const fileNames = fs.readdirSync(docsDirectory);
    const allDocuments = fileNames.map((fileName) => {
        const documentTitle = fileName.replace(".md", "");
        const fullDocumentPath = path.join(docsDirectory, fileName);
        const fileContents = fs.readFileSync(fullDocumentPath, "utf8");
        const matterResult = matter(fileContents);

        return {
            documentTitle,
            ...matterResult?.data
        }


    })
    return allDocuments.sort((a, b) => a.documentTitle.localeCompare(b.documentTitle));
}

export async function getSingleDocumentContent(documentTitle) {
    const fullPath = path.join(docsDirectory, `${documentTitle}.md`);
    const fileContent = fs.readFileSync(fullPath, "utf8");
    const matterResult = matter(fileContent);
    const processedContent = await remark().use(html).process(matterResult?.content);
    const htmlContent = processedContent.toString();

    return {
        ...matterResult?.data,
        htmlContent
    }
}
