export default function Leadership() {
  return (
    <section
      id="leadership"
      className="py-10 md:py-25 bg-light px-4 text-center"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-primary font-secondary border-b-2 border-accent inline-block mb-8">
          Leadership
        </h2>

        <div className="mb-8">
          <p className="font-primary text-base md:text-lg text-dark text-center ">
            Winklink Water Solutions is guided by a leadership team committed to
            improving water quality and access across Kenya and the wider East
            African region.
          </p>
        </div>
        <div className="space-y-2 md:space-y-4">
          <div className="p-6 items-center flex flex-col lg:flex-row lg:items-start lg:space-x-8 gap-10 lg:gap-12">
            <div className="w-full lg:w-auto md:shrink-0 flex justify-center">
              {/* <img
              src="./src/assets/images/leader.png"
              alt="Leader 1"
              className="w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full object-cover shadow-md"
            /> */}
            </div>
            <div className="text-center lg:text-left max-w-3xl">
              <div className="border-b-2 border-orange-custom inline-block pb-1 mb-4">
                <h3 className="text-xl font-primary font-semibold text-dark">
                  Charles Munala
                </h3>
                <h4 className="font-primary font-semibold text-dark">
                  CEO & Founder
                </h4>
              </div>
              <p className="text-dark font-primary leading-relaxed text-[15px] md:text-base">
                Charles Munala leads Winklink Water Solutions with a clear
                vision to deliver reliable and sustainable water purification
                solutions. Since the company’s founding in 2020 and
                incorporation in 2024, he has driven the company’s growth in
                water treatment and chemical supply across the region. Under his
                leadership, Winklink continues to focus on innovation,
                professionalism, and community impact, ensuring that more people
                gain access to clean and safe water.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
