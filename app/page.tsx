import Carousel from "./components/Carousel";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <main className="flex flex-col items-center pt-16 pb-24">
        {/* Title Section */}
        <div className="text-center flex flex-wrap gap-0 mb-12 px-4">
          <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-tight text-black leading-tight" style={{ fontFamily: '"Timeless Serif", serif' }}>
            <span className="block font-extralight">Design</span>
            <span className="block font-extralight">Brands &</span>
            <span className="block font-extralight">Interfaces</span>
          </h1>
        </div>

        {/* Carousel Section */}
        <div className="w-full">
          <Carousel />
        </div>
      </main>

      {/* About Section */}
      <section className="flex items-center justify-center px-8 py-24">
        <p
          className="text-left max-w-[600px] text-[#101010] text-[2.25rem] font-light leading-[150%] tracking-[-0.0225rem]"
          style={{ fontFeatureSettings: "'ss08' on" }}
        >
          <span className="inline">Timeless</span>
          <span className="inline-block align-middle mx-2">
            <Image src="/img-1.png" alt="" width={48} height={32} className="inline-block rounded" />
          </span>
          <span className="inline">is a design studio specialising in product design and</span>
          <span className="inline-block align-middle mx-2">
            <Image src="/img-2.png" alt="" width={48} height={32} className="inline-block rounded" />
          </span>
          <span className="inline">branding. We are on a mission to build brands, apps, and products</span>
          <span className="inline-block align-middle mx-2 relative group">
            <Image src="/img-3.png" alt="" width={48} height={32} className="inline-block rounded-full" />
            {/* Hover images */}
            <Image
              src="/hover-3-1.svg"
              alt=""
              width={54}
              height={54}
              className="absolute right-0 top-0 translate-x-0 translate-y-0 rotate-[-25deg] group-hover:translate-x-[30px] group-hover:translate-y-[-30px] rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out"
            />
            <Image
              src="/hover-3-2.svg"
              alt=""
              width={54}
              height={54}
              className="absolute right-0 top-0 translate-x-0 translate-y-0 rotate-[-35deg] group-hover:translate-x-[65px] group-hover:translate-y-[-50px] rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out"
            />
            <Image
              src="/hover-3-3.svg"
              alt=""
              width={54}
              height={54}
              className="absolute right-0 top-0 translate-x-[100px] translate-y-[-100px] rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out"
            />
          </span>
          <span className="inline">that endure.</span>
        </p>
      </section>
    </div>
  );
}
