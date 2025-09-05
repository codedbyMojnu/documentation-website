# Next.js ডকুমেন্টেশন ওয়েবসাইট - সম্পূর্ণ বাংলা টিউটোরিয়াল

হ্যালো ইভরিওয়ান। আশা করি, সবাই ভালো আছেন। আজকে আমরা একটি ডকুমেন্টেশন ওয়েবসাইট বানাবো।

## প্রজেক্ট পরিচিতি

আমরা আজ একটি পেশাদার ডকুমেন্টেশন ওয়েবসাইট তৈরি করব যা:

- **Markdown ফাইল** থেকে কন্টেন্ট রিড করবে
- **সার্চ ফিচার** থাকবে
- **ক্যাটাগরি এবং ট্যাগ** ফিল্টারিং
- **রেসপন্সিভ ডিজাইন**
- **Next.js App Router** ব্যবহার করে

## বিষয়বস্তুর তালিকা

1. [প্রজেক্ট পরিচিতি](#প্রজেক্ট-পরিচিতি)
2. [প্রয়োজনীয় প্রস্তুতি](#প্রয়োজনীয়-প্রস্তুতি)
3. [প্রজেক্ট সেটআপ](#প্রজেক্ট-সেটআপ)
4. [ফোল্ডার স্ট্রাকচার](#ফোল্ডার-স্ট্রাকচার)
5. [বেসিক কনফিগারেশন](#বেসিক-কনফিগারেশন)
6. [কম্পোনেন্ট তৈরি](#কম্পোনেন্ট-তৈরি)
7. [মার্কডাউন পার্সার](#মার্কডাউন-পার্সার)
8. [ডায়নামিক রাউটিং](#ডায়নামিক-রাউটিং)

---

### প্রজেক্টের বৈশিষ্ট্য:

- ✅ মডার্ন Next.js 14 ব্যবহার
- ✅ Tailwind CSS স্টাইলিং
- ✅ Gray-matter দিয়ে Markdown parsing
- ✅ Remark দিয়ে HTML রূপান্তর
- ✅ ডায়নামিক রাউটিং
- ✅ সার্চ ফাংশনালিটি

---

## প্রয়োজনীয় প্রস্তুতি

### যা জানতে হবে:

- **HTML/CSS** এর বেসিক ধারণা
- **JavaScript** এর মৌলিক বিষয়
- **React** এর প্রাথমিক জ্ঞান (কম্পোনেন্ট, props, state)

### যা ইনস্টল থাকতে হবে:

- **Node.js** (16.8 বা তার পরের ভার্সন)
- **VS Code** অথবা অন্য কোন এডিটর
- **Terminal/Command Prompt**

---

## ১: প্রজেক্ট সেটআপ এবং প্রাথমিক কনফিগারেশন

### ধাপ ১: Next.js প্রজেক্ট তৈরি

টার্মিনাল খুলুন এবং নিচের কমান্ড রান করুন:

```bash
npx create-next-app@latest docucraft
```

**প্রশ্নগুলোর উত্তর:**

- Would you like to use TypeScript? → **No**
- Would you like to use ESLint? → **Yes**
- Would you like to use Tailwind CSS? → **Yes**
- Would you like to use `src/` directory? → **No**
- Would you like to use App Router? → **Yes**
- Would you like to customize the default import alias? → **No**

### ধাপ ২: প্রয়োজনীয় প্যাকেজ ইনস্টল

```bash
cd docucraft
npm install gray-matter remark remark-html @tailwindcss/typography
```

### প্যাকেজগুলোর কাজ:

- **gray-matter**: Markdown ফাইলের front matter পার্স করার জন্য
- **remark**: Markdown কে HTML এ কনভার্ট করার জন্য
- **remark-html**: Remark এর HTML প্লাগিন
- **@tailwindcss/typography**: সুন্দর typography styling এর জন্য

### ধাপ ৩: প্রাথমিক ফাইল স্ট্রাকচার তৈরি

```
docucraft/
├── app/
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── components/
├── docs/
├── lib/
├── utils/
├── hooks/
└── package.json
```

প্রয়োজনীয় ফোল্ডার তৈরি করুন:

```bash
mkdir components docs lib utils hooks
```

---

## ভিডিও ২: Tailwind CSS কনফিগারেশন এবং Typography সেটআপ

### ধাপ ১: Tailwind কনফিগারেশন আপডেট

`tailwind.config.js` ফাইল আপডেট করুন:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("@tailwindcss/typography")],
};
```

### ধাপ ২: Typography কনফিগারেশন

`typography.js` ফাইল তৈরি করুন:

```javascript
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default {
  className: inter.className,
  // Typography configurations
};
```

### ধাপ ৩: Global CSS আপডেট

`app/globals.css` ফাইলে Tailwind directives যোগ করুন:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom styles */
.prose {
  max-width: none;
}
```

---

## ভিডিও ৩: Markdown ডেটা হ্যান্ডলিং এবং lib/doc.js তৈরি

### ধাপ ১: Sample Markdown ফাইল তৈরি

`docs/introduction.md` তৈরি করুন:

```markdown
---
title: "Introduction"
date: "2024-02-12"
parent: null
order: 1
author: Alex B
category: General
tags: ["intro", "getting-started"]
---

## API Documentation

Use the Protocol API to access contacts, conversations, group messages, and more.

### Getting Started

To get started, create a new application in your developer settings.
```

### ধাপ ২: Document Library তৈরি

`lib/doc.js` ফাইল তৈরি করুন:

```javascript
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "docs");

// সব ডকুমেন্ট লিস্ট করার ফাংশন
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

  // Order অনুযায়ী সর্ট করা
  return allDocuments.sort((a, b) => {
    if (a.order < b.order) return -1;
    if (a.order > b.order) return 1;
    return 0;
  });
}

// নির্দিষ্ট ডকুমেন্টের কন্টেন্ট পাওয়ার ফাংশন
export async function getDocumentContent(id) {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const matterResult = matter(fileContents);

  // Markdown কে HTML এ কনভার্ট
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

### ব্যাখ্যা:

- **fs**: ফাইল সিস্টেম রিড করার জন্য
- **path**: ফাইল পাথ হ্যান্ডেল করার জন্য
- **matter**: Front matter পার্স করার জন্য
- **remark**: Markdown প্রসেসিং

---

## ভিডিও ৪: Layout এবং Header Component তৈরি

### ধাপ ১: Root Layout সেটআপ

`app/layout.js` আপডেট করুন:

```javascript
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { getDocuments } from "@/lib/doc";
import { Suspense } from "react";
import Loading from "@/components/Loading";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "DocuCraft - A Documentation Website",
  description: "A modern documentation website built with Next.js",
};

export default function RootLayout({ children }) {
  const allDocuments = getDocuments();

  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="h-full lg:ml-72 xl:ml-80">
          <Suspense fallback={<Loading />}>
            <Header docs={allDocuments} />
            <div className="relative px-4 pt-14 sm:px-6 lg:px-8">
              <main className="flex-auto py-16">
                <div className="absolute inset-0 -z-10 mx-0 max-w-none overflow-hidden">
                  <div className="absolute left-1/2 top-0 ml-[-38rem] h-[25rem] w-[81.25rem]">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#36b49f] to-[#DBFF75] opacity-40"></div>
                  </div>
                </div>
                {children}
              </main>
            </div>
          </Suspense>
        </div>
      </body>
    </html>
  );
}
```

### ধাপ ২: Loading Component তৈরি

`components/Loading.jsx`:

```javascript
const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
    </div>
  );
};

export default Loading;
```

### ধাপ ৩: Logo Component তৈরি

`components/Logo.jsx`:

```javascript
import Link from "next/link";

const Logo = () => {
  return (
    <div className="flex items-center">
      <Link href="/" className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-emerald-500 rounded-md flex items-center justify-center">
          <span className="text-white font-bold text-lg">D</span>
        </div>
        <span className="text-xl font-bold text-gray-900 dark:text-white">
          DocuCraft
        </span>
      </Link>
    </div>
  );
};

export default Logo;
```

### ধাপ ৪: Header Component তৈরি

`components/Header.jsx`:

```javascript
import Logo from "./Logo";
import Search from "./Search";
import Sidebar from "./Sidebar";

const Header = ({ docs }) => {
  return (
    <header className="fixed inset-y-0 left-0 z-40 contents w-72 overflow-y-auto border-r border-zinc-900/10 px-6 pb-8 pt-4 lg:block xl:w-80">
      <Logo />
      <div className="fixed inset-x-0 top-0 z-50 bg-white px-4 backdrop-blur-sm transition sm:px-6 lg:left-72 lg:z-30 lg:px-8 xl:left-80">
        <div className="container flex h-14 items-center justify-between gap-12">
          <div className="absolute inset-x-0 top-full h-px bg-zinc-900/7.5 transition"></div>
          <Search docs={docs} />
        </div>
      </div>
      <Sidebar docs={docs} />
    </header>
  );
};

export default Header;
```

---

## ভিডিও ৫: Search Functionality এবং Debounce Hook

### ধাপ ১: Debounce Hook তৈরি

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

### ধাপ ২: Search Component তৈরি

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

  function handleChange(e) {
    const value = e.target.value;
    setTerm(value);
    doSearch(value);
  }

  const doSearch = useDebounce((term) => {
    const found = docs.filter((doc) => {
      return doc.title.toLowerCase().includes(term.toLowerCase());
    });
    setSearchResult(found);
  }, 500);

  function closeSearchResults(event) {
    event.preventDefault();
    router.push(event.target.href);
    setTerm("");
  }

  return (
    <>
      <div className="lg:block lg:max-w-md lg:flex-auto">
        <div className="flex h-8 w-full items-center gap-2 rounded-full bg-white pl-2 pr-3 text-sm text-zinc-500 ring-1 ring-zinc-900/10">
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
            placeholder="Search..."
            onChange={handleChange}
            className="flex-1 focus:border-none focus:outline-none"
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

### ধাপ ৩: SearchResult Component তৈরি

`components/SearchResult.jsx`:

```javascript
import Link from "next/link";

const SearchResult = ({ results, term, closeSearchResults }) => {
  return (
    <div className="absolute top-12 left-0 w-full bg-white border border-gray-300 rounded-md shadow-lg z-50 max-h-96 overflow-y-auto">
      {results.length > 0 ? (
        <ul className="py-2">
          {results.map((result) => (
            <li key={result.id} className="px-4 py-2 hover:bg-gray-100">
              <Link
                href={`/docs/${result.id}`}
                onClick={closeSearchResults}
                className="block text-gray-900 hover:text-blue-600"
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

**বিশেষ দ্রষ্টব্য:** এই টিউটোরিয়ালটি Next.js এর আধুনিক App Router ব্যবহার করে তৈরি। প্রতিটি ধাপ সহজ ভাষায় ব্যাখ্যা করা হয়েছে যাতে নতুন ডেভেলপাররা সহজেই বুঝতে পারেন।

---

_[বাকি ৩টি ভিডিওর টিউটোরিয়াল পরবর্তী অংশে থাকবে...]_
