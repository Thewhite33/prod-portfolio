'use client';

export default function Hero() {
  const scrollToGallery = () => {
    const gallery = document.querySelector('.gallery-section');
    if (gallery) {
      gallery.scrollIntoView({ behavior: 'smooth' });
    }
  };
  

  return (
    <section className="relative w-full h-[100dvh] overflow-hidden">

      {/* Video Background */}
      <div className="absolute top-0 left-0 w-full h-full z-[1] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 scale-[1.5] md:scale-[1.3]"
        >
          <source
            src="https://avq7bqeuc8.ufs.sh/f/7FebRe2Nvk89fwocok8WTClwLXeV3EgxNPi9pyoSIuA5b4qs"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Dark overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-[2]" />

      {/* HERO TEXT — Bottom Left */}
      <div className="absolute bottom-8 left-12 z-[3] text-left">
        <h1 className="text-[clamp(3.5rem,9vw,9rem)] font-semibold font-[Geist_Mono] tracking-wider leading-[0.9] uppercase mb-2 text-white">
          Sreechith
        </h1>

        <h2 className="text-[clamp(2.5rem,6vw,6rem)] font-semibold font-[Geist_Mono] tracking-wider leading-none text-white">
          VIJAYAN DAMODAR
        </h2>
      </div>

      {/* Scroll Indicator — Center */}
      <div
        onClick={scrollToGallery}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2 cursor-pointer animate-bounce"
      >
        {/* <p className="font-['Italiana'] text-[clamp(1rem,1.5vw,1.5rem)] italic tracking-widest text-white">
          Scroll
        </p> */}

        <div className="relative w-0.5 h-8 bg-white">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[8px] border-t-white" />
        </div>
      </div>

    </section>
  );
}