# 🚀 DocuCraft: Next.js ডকুমেন্টেশন ওয়েবসাইট - সম্পূর্ণ বাংলা টিউটোরিয়াল

**Next.js 14 + Markdown দিয়ে পেশাদার ডকুমেন্টেশন সাইট তৈরি করুন**

---

## 📚 প্রজেক্ট ওভারভিউ

আমরা তৈরি করব একটি আধুনিক ডকুমেন্টেশন ওয়েবসাইট যাতে থাকবে:

- ✅ Markdown থেকে automatic content generation
- ✅ Real-time search functionality
- ✅ Category/Tag/Author filtering
- ✅ Responsive design
- ✅ SEO optimized

## 🛠️ টেকনোলজি স্ট্যাক

- **Next.js 14** (App Router)
- **Tailwind CSS** (Styling)
- **Gray-matter** (Markdown parsing)
- **Remark** (HTML conversion)

---

## ভিডিও ১: প্রজেক্ট সেটআপ

### ধাপ ১: Next.js প্রজেক্ট তৈরি

```bash
npx create-next-app@latest docucraft
# TypeScript? → No
# Tailwind CSS? → Yes
# App Router? → Yes

cd docucraft
npm install gray-matter remark remark-html @tailwindcss/typography
```

### ধাপ ২: ফোল্ডার স্ট্রাকচার

```bash
mkdir components docs lib utils hooks
```

### ধাপ ৩: Tailwind Config

`tailwind.config.js`:

```javascript
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  plugins: [require("@tailwindcss/typography")],
};
```

---

## ভিডিও ২: Markdown পার্সার এবং Core Library

### ধাপ ১: Sample Markdown ফাইল

`docs/introduction.md`:

```markdown
---
title: "API Introduction"
date: "2024-02-12"
parent: null
order: 1
author: Alex Rahman
category: General
tags: ["intro", "api"]
---

## Welcome to Protocol API

এটি একটি শক্তিশালী RESTful API।

### Features

- Fast Performance
- Secure Authentication
- Comprehensive Documentation
```

### ধাপ ২: Document Library

`lib/doc.js`:

```javascript
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "docs");

export function getDocuments() {
  const fileNames = fs.readdirSync(postsDirectory);

  const allDocuments = fileNames.map((fileName) => {
    const id = fileName.replace(".md", "");
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const matterResult = matter(fileContents);

    return {
      id,
      ...matterResult.data,
    };
  });

  return allDocuments.sort((a, b) => a.order - b.order);
}

export async function getDocumentContent(id) {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const matterResult = matter(fileContents);

  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);

  const contentHtml = processedContent.toString();

  return {
    id,
    contentHtml,
    ...matterResult.data,
  };
}
```

---

## ভিডিও ৩: Layout এবং Components

### ধাপ ১: Loading Component

`components/Loading.jsx`:

```javascript
const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-emerald-500"></div>
    </div>
  );
};
export default Loading;
```

### ধাপ ২: Logo Component

`components/Logo.jsx`:

```javascript
import Link from "next/link";

const Logo = () => {
  return (
    <div className="flex items-center mb-8">
      <Link href="/" className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center">
          <span className="text-white font-bold text-xl">D</span>
        </div>
        <span className="text-2xl font-bold text-gray-900">DocuCraft</span>
      </Link>
    </div>
  );
};
export default Logo;
```

### ধাপ ৩: Root Layout

`app/layout.js`:

```javascript
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { getDocuments } from "@/lib/doc";
import { Suspense } from "react";
import Loading from "@/components/Loading";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "DocuCraft - Documentation Platform",
  description: "Modern documentation website built with Next.js",
};

export default function RootLayout({ children }) {
  const allDocuments = getDocuments();

  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="lg:ml-72 xl:ml-80">
          <Suspense fallback={<Loading />}>
            <Header docs={allDocuments} />
            <div className="px-4 pt-14 sm:px-6 lg:px-8">
              <main className="mx-auto max-w-4xl py-8">{children}</main>
            </div>
          </Suspense>
        </div>
      </body>
    </html>
  );
}
```

---

## ভিডিও ৪: Search Functionality

### ধাপ ১: Debounce Hook

`hooks/useDebounce.js`:

```javascript
import { useEffect, useRef } from "react";

export const useDebounce = (callback, delay) => {
  const timeoutIdRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, []);

  const debouncedCallback = (...args) => {
    if (timeoutIdRef.current) {
      clearTimeout(timeoutIdRef.current);
    }
    timeoutIdRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  };

  return debouncedCallback;
};
```

### ধাপ ২: Search Component

`components/Search.jsx`:

```javascript
"use client";

import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import SearchResult from "./SearchResult";
import { useRouter } from "next/navigation";

const Search = ({ docs }) => {
  const [searchResult, setSearchResult] = useState([]);
  const [term, setTerm] = useState("");
  const router = useRouter();

  const doSearch = useDebounce((term) => {
    const found = docs.filter((doc) => {
      return doc.title.toLowerCase().includes(term.toLowerCase());
    });
    setSearchResult(found);
  }, 500);

  function handleChange(e) {
    const value = e.target.value;
    setTerm(value);
    doSearch(value);
  }

  function closeSearchResults(event) {
    event.preventDefault();
    router.push(event.target.href);
    setTerm("");
  }

  return (
    <>
      <div className="lg:max-w-md lg:flex-auto">
        <div className="flex h-10 w-full items-center gap-3 rounded-lg bg-white pl-3 pr-3 ring-1 ring-zinc-900/10">
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={term}
            placeholder="Search documentation..."
            onChange={handleChange}
            className="flex-1 bg-transparent focus:outline-none"
          />
        </div>
      </div>
      {term && term.trim().length > 0 && (
        <SearchResult
          results={searchResult}
          term={term}
          closeSearchResults={closeSearchResults}
        />
      )}
    </>
  );
};

export default Search;
```

### ধাপ ৩: Search Result Component

`components/SearchResult.jsx`:

```javascript
import Link from "next/link";

const SearchResult = ({ results, term, closeSearchResults }) => {
  return (
    <div className="absolute top-12 left-0 w-full bg-white border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
      {results.length > 0 ? (
        <ul className="py-2">
          {results.map((result) => (
            <li key={result.id} className="px-4 py-2 hover:bg-gray-100">
              <Link
                href={`/docs/${result.id}`}
                onClick={closeSearchResults}
                className="block text-gray-900"
              >
                <div className="font-medium">{result.title}</div>
                <div className="text-sm text-gray-500">
                  {result.category} • {result.author}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="px-4 py-8 text-center text-gray-500">
          No results found for "{term}"
        </div>
      )}
    </div>
  );
};

export default SearchResult;
```

---

## ভিডিও ৫: Sidebar Navigation

### ধাপ ১: Utility Functions

`utils/doc-util.js`:

```javascript
export function getDocumentsByCategory(docs, category) {
  return docs.filter((doc) => doc.category === category);
}

export function getDocumentsByAuthor(docs, author) {
  return docs.filter((doc) => encodeURI(doc.author) === author);
}

export function getDocumentsByTag(docs, tag) {
  return docs.filter((doc) => doc.tags.some((inputTag) => inputTag === tag));
}
```

### ধাপ ২: Sidebar Component

`components/Sidebar.jsx`:

```javascript
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  getDocumentsByTag,
  getDocumentsByAuthor,
  getDocumentsByCategory,
} from "@/utils/doc-util";

const Sidebar = ({ docs }) => {
  const pathName = usePathname();
  const [rootNodes, setRootNodes] = useState([]);
  const [nonRootNodesGrouped, setNonRootNodesGrouped] = useState({});

  useEffect(() => {
    let matchedDocs = docs;

    if (pathName.includes("/tags")) {
      const tag = pathName.split("/")[2];
      matchedDocs = getDocumentsByTag(docs, tag);
    } else if (pathName.includes("/authors")) {
      const author = pathName.split("/")[2];
      matchedDocs = getDocumentsByAuthor(docs, author);
    } else if (pathName.includes("/categories")) {
      const category = pathName.split("/")[2];
      matchedDocs = getDocumentsByCategory(docs, category);
    }

    const roots = matchedDocs.filter((post) => !post.parent);
    const nonRoots = Object.groupBy(
      matchedDocs.filter((post) => post.parent),
      ({ parent }) => parent
    );

    roots.sort((a, b) => a.order - b.order);
    setRootNodes([...roots]);
    setNonRootNodesGrouped({ ...nonRoots });
  }, [pathName, docs]);

  return (
    <nav className="my-10">
      <ul role="list" className="space-y-2">
        {rootNodes.map((rootNode) => (
          <li key={rootNode.id}>
            <Link
              className="block py-2 px-3 text-sm text-zinc-900 hover:bg-zinc-50 rounded-md transition"
              href={`/docs/${rootNode.id}`}
            >
              {rootNode.title}
            </Link>
            {nonRootNodesGrouped[rootNode.id] && (
              <ul className="ml-4 mt-2 space-y-1">
                {nonRootNodesGrouped[rootNode.id].map((subRoot) => (
                  <li key={subRoot.id}>
                    <Link
                      className="block py-1 px-3 text-sm text-zinc-600 hover:text-zinc-900 rounded-md"
                      href={`/docs/${rootNode.id}/${subRoot.id}`}
                    >
                      {subRoot.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;
```

### ধাপ ৩: Header Component

`components/Header.jsx`:

```javascript
import Logo from "./Logo";
import Search from "./Search";
import Sidebar from "./Sidebar";

const Header = ({ docs }) => {
  return (
    <>
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:w-72 xl:w-80">
        <div className="flex h-full flex-col overflow-y-auto border-r border-zinc-900/10 bg-white px-6 pb-8 pt-4">
          <Logo />
          <Sidebar docs={docs} />
        </div>
      </div>

      <div className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-zinc-900/10 lg:left-72 xl:left-80">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="lg:hidden">
            <button className="flex h-6 w-6 items-center justify-center">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
          <Search docs={docs} />
        </div>
      </div>
    </>
  );
};

export default Header;
```

---

## ভিডিও ৬: Dynamic Routes এবং Content Display

### ধাপ ১: Landing Page

`components/Landing.jsx`:

```javascript
import Link from "next/link";

const Landing = () => {
  return (
    <article>
      <div className="relative mx-auto px-4">
        <div className="grid max-w-[40rem] grid-cols-1 gap-y-16 lg:max-w-none lg:grid-cols-5">
          <div className="flex flex-col lg:col-span-2 justify-center">
            <h1 className="text-6xl font-extrabold text-slate-900">
              DocuCraft
            </h1>
            <p className="mt-6 text-base text-slate-700">
              আধুনিক ডকুমেন্টেশন ওয়েবসাইট তৈরির জন্য একটি সুন্দর টেমপ্লেট।
              Next.js এবং Markdown ব্যবহার করে তৈরি।
            </p>
            <div className="mt-10 flex gap-4">
              <Link
                href="/docs/introduction"
                className="bg-slate-900 text-white px-4 py-3 rounded-lg hover:bg-slate-700"
              >
                শুরু করুন
              </Link>
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-8 shadow-xl">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">D</span>
                </div>
                <h3 className="text-xl font-bold">DocuCraft</h3>
                <p className="text-gray-600">Modern Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default Landing;
```

### ধাপ ২: Home Page

`app/page.js`:

```javascript
import Landing from "@/components/Landing";

export default function Home() {
  return <Landing />;
}
```

### ধাপ ৩: Dynamic Content Page

`app/docs/[contentId]/page.js`:

```javascript
import ContentDisplay from "@/components/ContentDisplay";

const ContentPage = ({ params: { contentId } }) => {
  return <ContentDisplay id={contentId} />;
};

export default ContentPage;
```

### ধাপ ৪: Content Display Component

`components/ContentDisplay.jsx`:

```javascript
import { getDocumentContent } from "@/lib/doc";
import Link from "next/link";
import Tag from "./Tag";

const ContentDisplay = async ({ id }) => {
  const documentContent = await getDocumentContent(id);

  return (
    <article className="prose max-w-none">
      <div className="not-prose mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {documentContent.title}
        </h1>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
          <span>📅 {documentContent.date}</span>
          <Link
            href={`/authors/${documentContent.author}`}
            className="text-blue-600"
          >
            👤 {documentContent.author}
          </Link>
          <Link
            href={`/categories/${documentContent.category}`}
            className="text-green-600"
          >
            📂 {documentContent.category}
          </Link>
        </div>

        <div className="mb-8">
          {documentContent.tags &&
            documentContent.tags.map((tag) => <Tag key={tag} tag={tag} />)}
        </div>
      </div>

      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: documentContent.contentHtml }}
      />
    </article>
  );
};

export default ContentDisplay;
```

### ধাপ ৫: Tag Component

`components/Tag.jsx`:

```javascript
import Link from "next/link";

const Tag = ({ tag }) => {
  return (
    <Link
      href={`/tags/${tag}`}
      className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-2 mb-2 hover:bg-blue-200"
    >
      #{tag}
    </Link>
  );
};

export default Tag;
```

---

## ভিডিও ৭: Category/Tag/Author Pages

### ধাপ ১: Category Page

`app/categories/[name]/page.js`:

```javascript
import { getDocuments } from "@/lib/doc";
import { getDocumentsByCategory } from "@/utils/doc-util";
import Link from "next/link";

const CategoryPage = ({ params: { name } }) => {
  const allDocs = getDocuments();
  const categoryDocs = getDocumentsByCategory(allDocs, name);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Category: {name}</h1>
      <div className="grid gap-6">
        {categoryDocs.map((doc) => (
          <div key={doc.id} className="border rounded-lg p-6 hover:shadow-md">
            <h2 className="text-xl font-semibold mb-2">
              <Link href={`/docs/${doc.id}`} className="hover:text-blue-600">
                {doc.title}
              </Link>
            </h2>
            <div className="text-sm text-gray-600">
              {doc.date} • {doc.author}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
```

### ধাপ ২: Tag Page

`app/tags/[name]/page.js`:

```javascript
import { getDocuments } from "@/lib/doc";
import { getDocumentsByTag } from "@/utils/doc-util";
import Link from "next/link";

const TagPage = ({ params: { name } }) => {
  const allDocs = getDocuments();
  const tagDocs = getDocumentsByTag(allDocs, name);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">#{name}</h1>
      <div className="grid gap-6">
        {tagDocs.map((doc) => (
          <div key={doc.id} className="border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-2">
              <Link href={`/docs/${doc.id}`}>{doc.title}</Link>
            </h2>
            <div className="text-sm text-gray-600">
              {doc.category} • {doc.author}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TagPage;
```

### ধাপ ৩: Author Page

`app/authors/[name]/page.js`:

```javascript
import { getDocuments } from "@/lib/doc";
import { getDocumentsByAuthor } from "@/utils/doc-util";
import Link from "next/link";

const AuthorPage = ({ params: { name } }) => {
  const allDocs = getDocuments();
  const authorDocs = getDocumentsByAuthor(allDocs, name);
  const decodedName = decodeURI(name);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">{decodedName}</h1>
      <p className="text-gray-600 mb-8">{authorDocs.length} articles</p>
      <div className="grid gap-6">
        {authorDocs.map((doc) => (
          <div key={doc.id} className="border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-2">
              <Link href={`/docs/${doc.id}`}>{doc.title}</Link>
            </h2>
            <div className="text-sm text-gray-600">
              {doc.date} • {doc.category}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuthorPage;
```

---

## ভিডিও ৮: Sub-Routes এবং Error Handling

### ধাপ ১: Sub-Content Route

`app/docs/[contentId]/[subContentId]/page.js`:

```javascript
import ContentDisplay from "@/components/ContentDisplay";

const SubContentPage = ({ params: { subContentId } }) => {
  return <ContentDisplay id={subContentId} />;
};

export default SubContentPage;
```

### ধাপ ২: Error Page

`app/error.js`:

```javascript
"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        কিছু ভুল হয়েছে!
      </h2>
      <button
        onClick={() => reset()}
        className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-700"
      >
        আবার চেষ্টা করুন
      </button>
    </div>
  );
}
```

---

## 🚀 প্রজেক্ট চালানো এবং টেস্টিং

### Development Server চালানো

```bash
npm run dev
```

### Build এবং Production

```bash
npm run build
npm run start
```

### Deployment (Vercel)

```bash
npm install -g vercel
vercel
```

---

## 📋 সম্পূর্ণ চেকলিস্ট

- ✅ Next.js 14 সেটআপ
- ✅ Tailwind CSS কনফিগারেশন
- ✅ Markdown parsing system
- ✅ Dynamic routing
- ✅ Search functionality
- ✅ Category/Tag/Author filtering
- ✅ Responsive design
- ✅ Error handling
- ✅ SEO optimization

## 🎯 পরবর্তী পদক্ষেপ

1. **Dark Mode** যোগ করুন
2. **Mobile Navigation** উন্নত করুন
3. **Analytics** ইন্টিগ্রেট করুন
4. **PWA** ফিচার যোগ করুন
5. **Comment System** যোগ করুন

---

**🎉 অভিনন্দন! আপনি সফলভাবে একটি পেশাদার ডকুমেন্টেশন ওয়েবসাইট তৈরি করেছেন।**

এই টিউটোরিয়াল অনুসরণ করে আপনি Next.js এর আধুনিক বৈশিষ্ট্যগুলো শিখেছেন এবং একটি production-ready অ্যাপ্লিকেশন তৈরি করেছেন।
