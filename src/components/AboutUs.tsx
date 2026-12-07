export default function AboutUs() {
  return (
    <section
      id="about"
      className="py-10 md:py-25 bg-secondary/45 pt-30 px-04 text-center"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-primary font-secondary border-b-2 border-accent inline-block mb-8">
          About Us
        </h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <h4 className="text-lg font-primary font-bold mb-2 underline underline-offset-2 text-left">
              Company Overview
            </h4>
            <p className="text-left font-primary leading-relaxed mb-6 text-[15px] md:text-base">
              Winklink Water Solutions was established with a purpose to provide
              purified water solutions in Kenya and the larger eastern Africa.
              Our intention is to help address issue of water quality. Since our
              establishment, Winklink has been on a journey, seeking solutions
              on water treatment and chemical supply throughout the region. With
              increasing scarcity of clean water, we dedicate our self to
              provide reliable solutions to provide in the most professional
              approach, to uplift our communities. We are proud of our
              achievements so far and look to the future with enthusiasm, to
              grow with the needs of our customers. It was registered in 2020
              and incorporated in 2024.
            </p>
          </div>
          <div className="space-y-10">
            <div>
              <h4 className="text-lg font-primary font-bold mb-2 underline underline-offset-2 text-left">
                Our Mission
              </h4>
              <p className="text-left font-primary leading-relaxed text-[15px] md:text-base">
                Winklink Water Solutions is committed in providing the following
                services;
              </p>
              <ul className="list-disc list-inside mt-4 space-y-2 font-primary text-left ml-12 text-[15px] md:text-base">
                <li>Water treatment plants designing and fabrication.</li>
                <li>Automated water plants installation and servicing.</li>
                <li>Stainless steel works and fabrications.</li>
                <li>Water plants equipment’s importation.</li>
                <li>
                  All types of water tanks cleaning and sanitization services.
                </li>
                <li>
                  All types of water tanks cleaning and sanitization services.
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-primary font-bold mb-2 underline underline-offset-2 text-left">
                Company Policy
              </h4>
              <p className="text-left font-primary leading-relaxed text-[15px] md:text-base">
                At Winklink Water Solutions, we endeavor to remain committed to
                our mission as your most trusted innovation partners. We believe
                in team work and therefore rely on a dedicated and highly
                innovative team to provide the best service to our clients.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
