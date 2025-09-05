import Image from "next/image";
import Link from "next/link";

export default function MobileResponsiveHeader() {
  return (
    <div className="flex items-center gap-5 lg:hidden">
      <button
        type="button"
        className="flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-zinc-900/5 dark:hover:bg-white/5"
        aria-label="Toggle navigation"
      >
        <Image
          src="/hamburger.svg"
          alt="Menu"
          className="w-2.5 stroke-zinc-900 dark:stroke-white"
          width={96} // Example width, adjust as needed
          height={24}
        />
      </button>
      <Link aria-label="Home" href="/">
        <Image
          src="/logo.svg"
          alt="Protocol"
          className="h-6"
          width={96} // Example width, adjust as needed
          height={24}
        />
      </Link>
    </div>
  );
}
