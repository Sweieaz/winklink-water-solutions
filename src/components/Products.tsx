export default function Products() {
  const products = [
    "Ultrafiltration Equipment 1,000 LPH",
    "Reverse Osmosis System 1,000 LPH",
    "1,000 LPH RO System",
    "1,800W Solar Water Pump",
    "10 Inch Clear Filter Housing",
    "10 Inch CTO Carbon Filter",
    "10 Inch Jumbo Filters",
    "10 Inch Jumbo Housing",
    "10 Inch Jumbo String Wound Filter",
    "10 Inch Pleated Filter (0.2 micron)",
    "10 Inch PP Sediment Filters (10, 5 & 1 micron)",
    "10 Inch String Wound Filter",
    "10,000 LPH UV Sterilizer",
    "10 Inch Blue Filter Housing",
    "10 Inch Self Cleaning Filter",
    "100 PSI High Flow Diaphragm Pump",
    "125 LPH Reverse Osmosis System",
    "18.9L Barrel Caps",
    "2,000 LPH Reverse Osmosis System",
    "20 Inch String Wound Filter (10, 5 & 1 micron)",
    "20 Inch Carbon Filter",
    "20 Inch Filter Housing",
    "20 Inch Jumbo Housing",
    "20 L Automatic Rinsing Filling Capping Machine",
    "20 Inch Jumbo String Wound Filter",
    "20 Inch PP Sediment Filters (10, 5 & 1 micron)",
    "200–600 Gallon Water Filter Cabinet",
    "220V to 380V VFD Pump Controller",
    "23L Pressure Vessel",
    "250 LPH Reverse Osmosis System",
    "3-in-1 Bottle Pre-Washer",
    "3,000W Solar Pump",
    "3,000 LPD Sea Water Desalination System",
    "300W Solar Submersible Pump",
    "35W UV Sterilizer",
    "3g/5g/10g/20g Ozone Generator",
    "40 Inch PP Filters (10, 5 & 1 micron)",
    "4040 Stainless Steel Membrane Housing",
    "4040 Vontron Membranes",
    "4SDM4/8 Electric Submersible Pump",
    "4SDM410 AC Submersible Pump",
    "500 LPH Reverse Osmosis System",
    "500 LPD Sea Water System",
    "600W Submersible Solar Pump",
    "7 Stage Under Sink RO System",
    "8040 Membrane Housing",
    "8040 Vontron Membranes",
    "Activated Carbon for Water Treatment",
    "Air Pump",
    "Anion Exchange Resin",
    "Automatic Pressure Control",
    "Automatic Voltage Regulator",
    "Automatic Water Dispenser",
    "Automatic Water Softener",
    "AVS30 Equipment Guard",
    "Biodigester Enzymes",
    "Biotech Bio Enzymes",
    "Chem-Aqua Biotech",
    "Filter Housing Systems",
    "RO Membranes",
    "Water Pumps",
    "Water Softener Systems",
    "Water Treatment Chemicals",
    "UV Sterilization Systems",
    "Ozone Generators",
    "Seawater Desalination Systems",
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
