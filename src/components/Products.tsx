export default function Products() {
  const products = [
    "Chemical Dosing Pumps",
    "Mic Sediments Filters",
    "CTO Carbon Filters",
    "GPD RO Membrane Filters",
    "Antiscalant Chemical",
    "FRP Vessel 844 plus MPV",
    "4040 SS MEmbrane Housing",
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
    "E1-100G-6",
    "LZM-15",
    "Pressure Switch",
    "Pressure Gauge",
    "PU Pressure Fittings",
    "RO Membrane",
    "Dosing Pump",
    "PVC-U Tee Fitting",
    "PVC-U Elbow Fitting",
    "PVC-U Reducer Bush Fitting",
    "PVC-U Socket Fitting",
    "ERA Glue",
  ];

  return (
    <section
      id="products"
      className="py-20 bg-secondary/45 overflow-hidden overflow-x-hidden  text-center"
    >
      <h2 className="text-3xl font-bold text-primary font-secondary border-b-2 border-accent inline-block mb-8">
        Our products
      </h2>

      <div className="relative overflow-hidden w-full">
        <div className="flex animate-marquee gap-6 w-max">
          {[...products, ...products].map((product, index) => (
            <div key={index} className="bg-white shadow-md p-6 rounded-xl">
              <p className="font-semibold">{product}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-10">
        <button className="bg-primary text-gray-200 font-primary px-8 py-3 rounded hover:bg-primary/60 transition-all duration-300 shadow-md">
          Shop Now
        </button>
      </div>
    </section>
  );
}
