import ContentDisplay from "@/components/ContentDisplay";
import { getSingleDocumentContent } from "@/lib/doc";

export default async function ContentPage({ params }) {
  const { contentTitle } = await params;
  const title = contentTitle?.length > 1 ? contentTitle[1] : contentTitle[0];
  const documentContent = await getSingleDocumentContent(title);

  return (

    <ContentDisplay documentContent={documentContent} />

  );
}