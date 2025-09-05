# Next.js ডকুমেন্টেশন ওয়েবসাইট - বাংলা টিউটোরিয়াল (দ্বিতীয় অংশ)

## ভিডিও ৬: Sidebar Navigation এবং Dynamic Content Display

### ধাপ ১: Utility Functions তৈরি

`utils/doc-util.js` ফাইল তৈরি করুন:

```javascript
// ক্যাটাগরি অনুযায়ী ডকুমেন্ট ফিল্টার করার ফাংশন
export function getDocumentsByCategory(docs, category) {
    return docs.filter(doc => doc.category === category);
}

// লেখক অনুযায়ী ডকুমেন্ট ফিল্টার করার ফাংশন
export function getDocumentsByAuthor(docs, author) {
    return docs.filter(doc => encodeURI(doc.author) === author);
}

// ট্যাগ অনুযায়ী ডকুমেন্ট ফিল্টার করার ফাংশন
export function getDocumentsByTag(docs, tag) {
    return docs.filter(doc => doc.tags.some(inputTag => inputTag === tag));
}
```

### ধাপ ২: Sidebar Component তৈরি

`components/Sidebar.jsx`:

```javascript
'use client'

import { useState, useEffect } from 'react';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDocumentsByTag, getDocumentsByAuthor, getDocumentsByCategory } from "@/utils/doc-util";

const Sidebar = ({ docs }) => {
    const pathName = usePathname();
    const [rootNodes, setRootNodes] = useState([]);
    const [nonRootNodesGrouped, setNonRootNodesGrouped] = useState({});

    useEffect(() => {
        let matchedDocs = docs;

        // পাথ অনুযায়ী ডকুমেন্ট ফিল্টার করা
        if (pathName.includes('/tags')) {
            const tag = pathName.split('/')[2];
            matchedDocs = getDocumentsByTag(docs, tag);
        } else if (pathName.includes('/authors')) {
            const author = pathName.split('/')[2];
            matchedDocs = getDocumentsByAuthor(docs, author);
        } else if (pathName.includes('/categories')) {
            const category = pathName.split('/')[2];
            matchedDocs = getDocumentsByCategory(docs, category);
        }

        // Root এবং Child ডকুমেন্ট আলাদা করা
        const roots = matchedDocs.filter((post) => !post.parent);
        
        const nonRoots = Object.groupBy(
            matchedDocs.filter((post) => post.parent),
            ({ parent }) => parent
        );

        // Root এ missing parent যোগ করা
        const nonRootsKeys = Reflect.ownKeys(nonRoots);
        nonRootsKeys.forEach(key => {
            const foundInRoots = roots.find((root) => root.id === key);
            if (!foundInRoots) {
                const foundInDocs = docs.find((doc) => doc.id === key);
                roots.push(foundInDocs);
            }
        });

        // Order অনুযায়ী সর্ট করা
        roots.sort((a, b) => {
            if (a.order < b.order) return -1;
            if (a.order > b.order) return 1;
            return 0;
        });

        setRootNodes([...roots]);
        setNonRootNodesGrouped({ ...nonRoots });
    }, [pathName, docs]);

    return (
        <nav className="lg:block my-10">
            <ul>
                <div className="relative mt-3 pl-2">
                    <div className="absolute inset-x-0 top-0 bg-zinc-800/2.5"></div>
                    <div className="absolute inset-y-0 left-2 w-px bg-zinc-900/10"></div>
                    <div className="absolute left-2 h-6 w-px bg-emerald-500"></div>
                    
                    <ul role="list" className="border-l border-transparent">
                        {rootNodes.map((rootNode) => (
                            <li key={rootNode.id} className="relative">
                                <Link
                                    className="flex justify-between gap-2 py-1 pl-4 pr-3 text-sm text-zinc-900 transition hover:text-zinc-600"
                                    href={`/docs/${rootNode.id}`}
                                >
                                    <span className="truncate">
                                        {rootNode.title}
                                    </span>
                                </Link>
                                
                                {/* Sub-documents থাকলে দেখানো */}
                                {nonRootNodesGrouped[rootNode.id] && (
                                    <ul role="list" className="border-l border-transparent">
                                        {nonRootNodesGrouped[rootNode.id].map((subRoot) => (
                                            <li key={subRoot.id}>
                                                <Link
                                                    className="flex justify-between gap-2 py-1 pl-7 pr-3 text-sm text-zinc-600 transition hover:text-zinc-900"
                                                    href={`/docs/${rootNode.id}/${subRoot.id}`}
                                                >
                                                    <span className="truncate">
                                                        {subRoot.title}
                                                    </span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </ul>
        </nav>
    );
};

export default Sidebar;
```

### ধাপ ৩: Tag Component তৈরি

`components/Tag.jsx`:

```javascript
import Link from "next/link";

const Tag = ({ tag }) => {
    return (
        <Link 
            href={`/tags/${tag}`}
            className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-2 mb-2 hover:bg-blue-200 transition-colors"
        >
            #{tag}
        </Link>
    );
};

export default Tag;
```

---

## ভিডিও ৭: Dynamic Routes এবং Content Display

### ধাপ ১: Landing Page তৈরি

`components/Landing.jsx`:

```javascript
import Image from "next/image";
import Link from "next/link";

const Landing = () => {
    return (
        <article>
            <div className="relative">
                <div className="relative mx-auto px-4">
                    <div className="mx-auto grid max-w-[40rem] grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-5">
                        
                        {/* Hero Content */}
                        <div className="flex flex-col lg:pb-6 lg:col-span-2 justify-center">
                            <h1 className="mt-4 text-6xl font-extrabold leading-none tracking-tight text-slate-900 sm:text-5xl">
                                DocuCraft
                            </h1>

                            <p className="mt-6 text-base leading-7 text-slate-700">
                                আধুনিক ডকুমেন্টেশন ওয়েবসাইট তৈরির জন্য একটি সুন্দর টেমপ্লেট। 
                                Next.js এবং Markdown ব্যবহার করে তৈরি।
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <Link
                                    href="/docs/introduction"
                                    className="inline-flex justify-center rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
                                >
                                    <span>শুরু করুন</span>
                                </Link>
                                
                                <Link
                                    href="/docs/quick-start"
                                    className="inline-flex justify-center rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                                >
                                    <span>দ্রুত শুরু</span>
                                </Link>
                            </div>
                        </div>
                        
                        {/* Hero Image */}
                        <div className="relative lg:col-span-3">
                            <div className="relative z-20 -mb-36 aspect-[853/682] max-w-[630px] rounded-xl bg-slate-200 shadow-xl ring-1 ring-slate-900/5 sm:-mb-16 lg:-mb-8 xl:-mb-16">
                                <div className="p-8 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl h-full flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <span className="text-white font-bold text-2xl">D</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900">DocuCraft</h3>
                                        <p className="text-gray-600 mt-2">Modern Documentation</p>
                                    </div>
                                </div>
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

### ধাপ ২: Home Page Setup

`app/page.js` আপডেট করুন:

```javascript
import Landing from "@/components/Landing";

export default function Home() {
    return (
        <Landing />
    );
}
```

### ধাপ ৩: Dynamic Route তৈরি

`app/docs/[contentId]/page.js` তৈরি করুন:

```javascript
import ContentDisplay from "@/components/ContentDisplay";

const ContentPage = ({ params: { contentId } }) => {
    return (
        <ContentDisplay id={contentId} />
    );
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
        <article className="prose dark:prose-invert max-w-none">
            {/* Document Header */}
            <div className="not-prose mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    {documentContent.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
                    <span>📅 {documentContent.date}</span>
                    <span>•</span>
                    <Link 
                        href={`/authors/${documentContent.author}`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                        👤 {documentContent.author}
                    </Link>
                    <span>•</span>
                    <Link 
                        href={`/categories/${documentContent.category}`}
                        className="text-green-600 hover:text-green-800 font-medium"
                    >
                        📂 {documentContent.category}
                    </Link>
                </div>
                
                {/* Tags */}
                <div className="mb-8">
                    {documentContent.tags && documentContent.tags.map((tag) => (
                        <Tag key={tag} tag={tag} />
                    ))}
                </div>
            </div>
            
            {/* Document Content */}
            <div 
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-blue-600 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded"
                dangerouslySetInnerHTML={{ __html: documentContent.contentHtml }} 
            />
        </article>
    );
};

export default ContentDisplay;
```

---

## ভিডিও ৮: Sub-Routes এবং Category/Tag/Author Pages

### ধাপ ১: Sub-Content Dynamic Route

`app/docs/[contentId]/[subContentId]/page.js` তৈরি করুন:

```javascript
import ContentDisplay from "@/components/ContentDisplay";

const SubContentPage = ({ params: { subContentId } }) => {
    return (
        <ContentDisplay id={subContentId} />
    );
};

export default SubContentPage;
```

### ধাপ ২: Category Page

`app/categories/[name]/page.js` তৈরি করুন:

```javascript
import { getDocuments } from "@/lib/doc";
import { getDocumentsByCategory } from "@/utils/doc-util";
import Link from "next/link";

const CategoryPage = ({ params: { name } }) => {
    const allDocs = getDocuments();
    const categoryDocs = getDocumentsByCategory(allDocs, name);

    return (
        <div className="max-w-4xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
                Category: {name}
            </h1>
            
            <div className="grid gap-6">
                {categoryDocs.map((doc) => (
                    <div key={doc.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <h2 className="text-xl font-semibold mb-2">
                            <Link 
                                href={`/docs/${doc.id}`}
                                className="text-gray-900 hover:text-blue-600"
                            >
                                {doc.title}
                            </Link>
                        </h2>
                        
                        <div className="text-sm text-gray-600 mb-3">
                            📅 {doc.date} • 👤 {doc.author}
                        </div>
                        
                        <p className="text-gray-700 line-clamp-2">
                            {doc.description || "No description available."}
                        </p>
                        
                        <div className="mt-4">
                            {doc.tags && doc.tags.slice(0, 3).map((tag) => (
                                <span 
                                    key={tag}
                                    className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded mr-2"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            
            {categoryDocs.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">
                        এই ক্যাটাগরিতে কোন ডকুমেন্ট পাওয়া যায়নি।
                    </p>
                </div>
            )}
        </div>
    );
};

export default CategoryPage;
```

### ধাপ ৩: Author Page

`app/authors/[name]/page.js` তৈরি করুন:

```javascript
import { getDocuments } from "@/lib/doc";
import { getDocumentsByAuthor } from "@/utils/doc-util";
import Link from "next/link";

const AuthorPage = ({ params: { name } }) => {
    const allDocs = getDocuments();
    const authorDocs = getDocumentsByAuthor(allDocs, name);
    const decodedName = decodeURI(name);

    return (
        <div className="max-w-4xl">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    {decodedName}
                </h1>
                <p className="text-gray-600">
                    লেখক - {authorDocs.length}টি আর্টিকেল
                </p>
            </div>
            
            <div className="grid gap-6">
                {authorDocs.map((doc) => (
                    <article key={doc.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <h2 className="text-xl font-semibold mb-2">
                            <Link 
                                href={`/docs/${doc.id}`}
                                className="text-gray-900 hover:text-blue-600"
                            >
                                {doc.title}
                            </Link>
                        </h2>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                            <span>📅 {doc.date}</span>
                            <span>📂 {doc.category}</span>
                        </div>
                        
                        <div className="mt-4">
                            {doc.tags && doc.tags.map((tag) => (
                                <Link
                                    key={tag}
                                    href={`/tags/${tag}`}
                                    className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mr-2 mb-2 hover:bg-blue-200"
                                >
                                    #{tag}
                                </Link>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default AuthorPage;
```

### ধাপ ৪: Tag Page

`app/tags/[name]/page.js` তৈরি করুন:

```javascript
import { getDocuments } from "@/lib/doc";
import { getDocumentsByTag } from "@/utils/doc-util";
import Link from "next/link";

const TagPage = ({ params: { name } }) => {
    const allDocs = getDocuments();
    const tagDocs = getDocumentsByTag(allDocs, name);

    return (
        <div className="max-w-4xl">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    #{name}
                </h1>
                <p className="text-gray-600">
                    {tagDocs.length}টি আর্টিকেল এই ট্যাগে পাওয়া গেছে
                </p>
            </div>
            
            <div className="grid gap-6">
                {tagDocs.map((doc) => (
                    <div key={doc.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <h2 className="text-xl font-semibold mb-2">
                            <Link 
                                href={`/docs/${doc.id}`}
                                className="text-gray-900 hover:text-blue-600"
                            >
                                {doc.title}
                            </Link>
                        </h2>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                            <span>📅 {doc.date}</span>
                            <Link 
                                href={`/authors/${doc.author}`}
                                className="text-blue-600 hover:text-blue-800"
                            >
                                👤 {doc.author}
                            </Link>
                            <Link 
                                href={`/categories/${doc.category}`}
                                className="text-green-600 hover:text-green-800"
                            >
                                📂 {doc.category}
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
            
            {tagDocs.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">
                        এই ট্যাগে কোন ডকুমেন্ট পাওয়া যায়নি।
                    </p>
                </div>
            )}
        </div>
    );
};

export default TagPage;
```

---

## ফাইনাল সেটআপ এবং টেস্টিং

### ধাপ ১: Error Page তৈরি

`app/error.js`:

```javascript
'use client'

import { useEffect } from 'react';

export default function Error({ error, reset }) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                কিছু ভুল হয়েছে!
            </h2>
            <p className="text-gray-600 mb-6">
                দুঃখিত, একটি অপ্রত্যাশিত ত্রুটি ঘটেছে।
            </p>
            <button
                onClick={() => reset()}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                আবার চেষ্টা করুন
            </button>
        </div>
    );
}
```

### ধাপ ২: প্রজেক্ট চালানো

```bash
npm run dev
```

### ধাপ ৩: Additional Markdown ফাইল তৈরি

`docs/quick-start.md`:

```markdown
---
title: 'Quick Start Guide'
date: '2024-02-13'
parent: null
order: 2
author: John Doe
category: Tutorial
tags: ["quick-start", "guide"]
---

## Quick Start

এই গাইড অনুসরণ করে আপনি দ্রুত শুরু করতে পারবেন।

### Installation

```bash
npm install docucraft
```

### Basic Usage

```javascript
import { DocuCraft } from 'docucraft';

const app = new DocuCraft();
app.start();
```
```

---

## প্রজেক্ট সম্পূর্ণ করার চেকলিস্ট

- ✅ Next.js 14 সেটআপ সম্পন্ন
- ✅ Tailwind CSS কনফিগারেশন
- ✅ Markdown পার্সিং সিস্টেম
- ✅ Dynamic রাউটিং
- ✅ Search functionality
- ✅ Category/Tag/Author filtering
- ✅ Responsive design
- ✅ Error handling

## গুরুত্বপূর্ণ টিপস

1. **File Structure**: সবসময় সঠিক ফাইল স্ট্রাকচার মেনে চলুন
2. **Component Reusability**: কম্পোনেন্ট রিইউজেবল রাখুন
3. **Error Handling**: প্রয়োজনীয় error boundary যোগ করুন
4. **Performance**: Image optimization এবং lazy loading ব্যবহার করুন
5. **SEO**: Metadata সঠিকভাবে সেট করুন

## পরবর্তী পদক্ষেপ

- 🚀 **Deployment**: Vercel বা Netlify তে deploy করুন
- 📱 **PWA**: Progressive Web App ফিচার যোগ করুন
- 🎨 **Theming**: Dark/Light mode যোগ করুন
- 📊 **Analytics**: Google Analytics ইন্টিগ্রেট করুন

---

**সফলভাবে প্রজেক্ট সম্পন্ন!** 🎉

এই টিউটোরিয়াল অনুসরণ করে আপনি একটি সম্পূর্ণ পেশাদার ডকুমেন্টেশন ওয়েবসাইট তৈরি করেছেন।