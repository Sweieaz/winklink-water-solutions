import Image from "next/image";

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="py-10 md:py-25 pt-30 bg-light text-center px-4"
    >
      <h2 className="text-3xl font-bold text-primary font-secondary border-b-2 border-accent inline-block mb-8">
        Our Solutions
      </h2>

      <p className="mt-4 text-gray-600 font-primary max-w-7xl mx-auto text-sm md:text-base">
        We take pride in working with leading technologies in water treatment
        and water purification to provide the highest possible water quality
        from your available sources. Our treatment process depending with the
        source and quality are:
      </p>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 mt-10 max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="bg-white md:rounded-tr-3xl md:rounded-bl-3xl shadow-md overflow-hidden flex flex-col">
          <Image
            src="/images/chemical.jpg"
            className="w-full h-90 sm:h-95 md:h-100 lg:h-110 object-cover shrink-0"
            alt="Chemical treatment"
            width={800}
            height={450}
          />

          <div className="p-6 text-left">
            <h3 className="font-semibold text-base md:text-lg text-primary font-secondary">
              Chemical Treatment
            </h3>
            <p className="text-gray-600 mt-2 text-base font-primary">
              This is treating a raw water chemically or by chemical addition
              for various purposes; For example addition of chlorine in raw
              water for disinfection against biological contamination,
              regulation of raw water or treated water pH. This is to have a pH
              of between 6.5-8.5 for potable water. Chemicals are also added for
              water recondition in different applications.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-primary/45 md:rounded-tl-3xl md:rounded-br-3xl shadow-md overflow-hidden flex flex-col">
          <Image
            src="/images/filtration.jpg"
            className="w-full h-90 sm:h-95 md:h-100 lg:h-110 object-cover shrink-0"
            alt="Filtration"
            width={800}
            height={450}
          />

          <div className="p-6 text-left">
            <h3 className="font-semibold text-base md:text-lg text-accent font-secondary">
              Filtration
            </h3>
            <p className="text-gray-600 mt-2 text-base font-primary">
              Water filtration systems are a cost-effective way to improve your
              water quality with less power requirement and minimum water loss.
              The systems are designed based on raw water quality and mostly to
              address issues of suspended particles, color and turbidity.
              Various types of filtration systems are available, including;
              Media filters, cartridge filters and ultra-filtration.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-primary/45 md:rounded-tl-3xl md:rounded-br-3xl shadow-md overflow-hidden flex flex-col">
          <Image
            src="/images/ro.jpg"
            className="w-full h-90 sm:h-95 md:h-100 lg:h-110 object-cover shrink-0"
            alt="Reverse Osmosis"
            width={800}
            height={450}
          />

          <div className="p-6 text-left">
            <h3 className="font-semibold text-base md:text-lg text-accent font-secondary">
              Reverse Osmosis
            </h3>
            <p className="text-gray-600 mt-2 text-base font-primary">
              This technology removes dissolved solids and impurities from
              water. It provides a low maintenance and almost chemical free
              option to help achieve clean, great tasting water after the
              membrane filtration process. Our systems are designed based on
              water quality and capacity, from home use to industrial.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white md:rounded-tr-3xl md:rounded-bl-3xl shadow-md overflow-hidden flex flex-col">
          <Image
            src="/images/softener.jpg"
            className="w-full h-90 sm:h-95 md:h-100 lg:h-110 object-cover shrink-0"
            alt="Water Softeners"
            width={800}
            height={450}
          />

          <div className="p-6 text-left">
            <h3 className="font-semibold text-base md:text-lg text-primary font-secondary">
              Water Softeners
            </h3>
            <p className="text-gray-600 mt-2 text-base font-primary">
              Presence of high calcium and magnesium ions in water makes it hard
              causing scaling and damage to water systems e.g hot water systems
              and pipes. Hard water does not lather easily with soap making it
              undesirable for laundry. Hence water softener is used to soften
              the hard water by use of ion exchange resin where soft ions
              replace the hard ions in the water making it soft.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
