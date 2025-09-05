import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (
    <article className="">
      <div className="relative">
        <div className=" relative mx-auto px-4 ">
          <div className="mx-auto grid max-w-[40rem] grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-5">
            <div className="flex flex-col lg:pb-6 lg:col-span-2 justify-center">
              <h1 className="mt-4 text-6xl font-extrabold leading-none tracking-tight text-slate-900 sm:text-5xl sm:leading-[3.5rem]">
                Protocol
              </h1>

              <p className="mt-6 text-base leading-7 text-slate-700">
                It doesn't matter if you have an API if nobody knows how to use
                it. Teach people the ins and outs of OAuth 2.0 and JWTs in style
                with Protocol, a beautiful API documentation template.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/introduction"
                  className="inline-flex justify-center rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700"
                >
                  <span>Get Started</span>
                </Link>
              </div>
            </div>
            {/* clip the image so negative offsets don't increase page height; avoid very large negative margins */}
            <div className="relative lg:col-span-3 overflow-hidden">
              <Image
                src="/banner.png"
                width={1600}
                height={1280}
                className="relative z-20 translate-y-4 sm:translate-y-0 aspect-[853/682] max-w-full sm:max-w-[630px] max-h-[70vh] rounded-xl bg-slate-200 shadow-xl shadow-black/5 ring-1 ring-slate-900/5"
                alt="Banner"
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
