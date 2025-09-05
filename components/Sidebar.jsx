import { formatDocumentTitle } from "@/utils/formatDocumentTitle";
import Link from "next/link";

export default function Sidebar({ docs }) {
  const rootFiles = docs.filter((doc) => !doc?.parent);
  const nonRootFiles = docs.filter((doc) => doc?.parent);

  const groupNonRootFiles = Object.groupBy(
    nonRootFiles,
    ({ parent }) => parent
  );

  return (
    <nav className="hidden lg:mt-10 lg:block">
      <ul role="list" className="border-l border-transparent">
        {rootFiles?.map((rootDoc) => (
          <li key={rootDoc.documentTitle} className="relative">
            <Link
              aria-current="page"
              className="flex justify-between gap-2 py-1 pl-4 pr-3 text-sm text-zinc-900 transition dark:text-white"
              href={`/docs/${rootDoc?.documentTitle}`}
            >
              <span className="truncate">
                {formatDocumentTitle(rootDoc?.documentTitle)}
              </span>
            </Link>
            <ul role="list">
              {groupNonRootFiles[rootDoc?.documentTitle]?.length > 0 &&
                groupNonRootFiles[rootDoc?.documentTitle].map((nonRootDoc) => (
                  <li key={nonRootDoc?.documentTitle}>
                    <Link
                      className="flex justify-between gap-2 py-1 pl-7 pr-3 text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                      href={`/docs/${rootDoc?.documentTitle}/${nonRootDoc?.documentTitle}`}
                    >
                      <span className="truncate">
                        {formatDocumentTitle(nonRootDoc?.documentTitle)}
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}
