import Image from "next/image";

export default function Products() {
  const products = [
    "Chemical Dosing Pumps",
    "Mic Sediments Filters",
    "CTO Carbon Filters",
    "GPD RO Membrane Filters",
    "Antiscalant Chemical",
    "FRP Vessel 844 plus MPV",
    "4040 SS Membrane Housing",
    "Pressure gauge 450 PSI",
    "4LPM Flowmeter",
    "Control Panel RO",
    "0.5HP Low Pressure Pump",
    "1.0HP High Pressure Pump",
    "High Energy Membranes",
    "20 Inch Mic Jumbo Filters",
    "Floating Switch",
    "16 Watts UV Lamp",
    "0.5Hp Booster Pump 0.37kw",
    "Pressure Control Unit 1.1kw",
    "MPV Valve",
    "Melt Blown PP Filter Cartridge",
    "Jumbo Melt Blown PP Filter Cartridge",
    "20 Inch Jumbo Blue Filter Housing",
    "Stainless Steel Membrane Housing",
    "Pressure Switch",
    "Pressure Gauge",
    "PU Pressure Fittings",
    "RO Membrane",
    "PVC-U Tee Fittings",
    "PVC-U Elbow Fittings",
    "PVC-U Reducer Bush Fittings",
    "PVC-U Male Socket Fittings",
    "PVC-U Female Socket Fittings",
    "Union Fittings",
    "Gate Valve",
    "ERA Glue",
    "Brass Solenoid Valve",
    "Ball Float Valve",
  ];

  // Convert product names into image filenames
  const getImagePath = (product: string) => {
    const slug = product
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    return `/images/products/${slug}.jpg`;
  };

  return (
    <section
      id="products"
      className="py-20 pt-30 bg-primary/45 overflow-hidden overflow-x-hidden text-center"
    >
      <h2 className="text-3xl font-bold text-accent font-secondary border-b-2 border-secondary-accent inline-block mb-8">
        Our Products
      </h2>

      <div className="relative overflow-hidden w-full">
        <div className="flex animate-marquee gap-6 w-max">
          {[...products, ...products].map((product, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl overflow-hidden w-64 shrink-0 hover:shadow-xl transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative w-full h-44 bg-gray-100">
                <Image
                  src={getImagePath(product)}
                  alt={product}
                  fill
                  sizes="256px"
                  className="object-contain p-3"
                />
              </div>

              {/* Product Name */}
              <div className="p-4 min-h-20 flex items-center justify-center">
                <p className="font-semibold text-gray-800">{product}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-10">
        <button className="bg-accent text-gray-200 font-primary px-8 py-3 rounded hover:bg-primary/60 transition-all duration-300 shadow-md">
          Shop Now
        </button>
      </div>
    </section>
  );
}
