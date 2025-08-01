import React from "react";

export type SpecItem = {
  label: string;
  value: string;
};

const specsData: SpecItem[] = [
  {
    label: "Material composition",
    value: "High-quality resin with embedded elements",
  },
  {
    label: "Care instructions",
    value: "Clean gently with soft cloth, avoid harsh chemicals",
  },
  {
    label: "Design type",
    value: "Handcrafted resin jewelry",
  },
  {
    label: "Finish",
    value: "Smooth polished surface",
  },
];

const ProductDetails = () => {
  return (
    <>
      {specsData.map((item, i) => (
        <div className="grid grid-cols-3" key={i}>
          <div>
            <p className="text-sm py-3 w-full leading-7 lg:py-4 pr-2 text-neutral-500">
              {item.label}
            </p>
          </div>
          <div className="col-span-2 py-3 lg:py-4 border-b">
            <p className="text-sm w-full leading-7 text-neutral-800 font-medium">
              {item.value}
            </p>
          </div>
        </div>
      ))}
    </>
  );
};

export default ProductDetails;
