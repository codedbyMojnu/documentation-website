import Link from "next/link";

export default function Tag({ tag }) {
  return (
    <Link href={`/tags/${tag}`} className="mr-2">
      {tag}
    </Link>
  );
}
