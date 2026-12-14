import Image from "next/image";
import TypingText from "./TypingEffect";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen text-white ">
      {/* Background Image */}
      <div className="absolute inset-0 translate-y-20">
        <Image
          src="/images/hero2.png"
          alt="Water solutions"
          fill
          className="object-cover object-[80%_center] md:object-right"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center md:items-start justify-center h-full text-center md:text-left px-4 md:pl-20">
        <h1 className="text-4xl md:text-5xl font-bold text-secondary leading-tight max-w-3xl font-secondary">
          WinkLink Water Solutions LTD
        </h1>

        <p className="mt-6 text-lg max-w-2xl text-left text-secondary border-b border-secondary/10 pb-4 font-primary font-medium">
          We deliver high-quality water purification solutions and professional
          installation services across Kenya, ensuring every drop is clean,
          safe, and reliable.
        </p>

        <TypingText text="Every drop counts..." />

        <div className="mt-4 flex flex-row items-center md:items-start gap-8">
          {/* Save Water */}
          <div className="flex flex-col items-center text-center animate-[float_2s_ease-in-out_infinite]">
            <Image
              src="/images/save-water.png"
              alt="Save Water"
              width={48}
              height={48}
              className="mt-2"
            />
            <span className="mt-2 text-sm md:text-lg text-secondary font-medium font-primary">
              Save Water
            </span>
          </div>

          {/* Fix Leaks */}
          <div className="flex flex-col items-center text-center animate-[float_3s_ease-in-out_infinite] [animation-delay:0.2s]">
            <Image
              src="/images/fix.png"
              alt="Fix Leaks"
              width={48}
              height={48}
              className="mt-2"
            />
            <span className="mt-2 text-sm md:text-lg text-secondary font-medium font-primary">
              Fix Leaks
            </span>
          </div>

          {/* Use Wisely */}
          <div className="flex flex-col items-center text-center animate-[float_3s_ease-in-out_infinite] [animation-delay:0.4s]">
            <Image
              src="/images/use-wisely.png"
              alt="Use Wisely"
              width={48}
              height={48}
              className="mt-2"
            />
            <span className="mt-2 text-sm md:text-lg text-secondary font-medium font-primary">
              Use Wisely
            </span>
          </div>

          {/* water installation */}
          <div className="flex flex-col items-center text-center animate-[float_3s_ease-in-out_infinite] [animation-delay:0.4s]">
            <Image
              src="/images/plumbing.png"
              alt="Water Installation"
              width={48}
              height={48}
              className="mt-2"
            />
            <span className="mt-2 text-sm md:text-lg text-secondary font-medium font-primary">
              Installation
            </span>
          </div>
        </div>
        <button>
          <a
            href="#contact"
            className="mt-8 inline-block font-primary font-bold  bg-white text-primary px-6 py-3 rounded-lg  hover:bg-secondary/10 hover:text-white transition"
          >
            Request a Quote
          </a>
        </button>
      </div>
    </section>
  );
}
