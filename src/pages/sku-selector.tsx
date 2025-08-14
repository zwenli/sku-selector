import { useState } from "react";
import {
  SpecAdjoinMatrix,
  type SpecMapperType,
  type SpecOptionType,
} from "../utils/spec-adjoin-matrix";

const specOptions: SpecOptionType[] = [
  {
    spuId: "1714881799060066304",
    specKey: "13",
    specName: "颜色",
    optionValues: ["红色", "紫色", "白色", "黑色"],
  },
  {
    spuId: "1714881799060066304",
    specKey: "14",
    specName: "套餐",
    optionValues: ["套餐一", "套餐二", "套餐三", "套餐四"],
  },
  {
    spuId: "1714881799060066304",
    specKey: "15",
    specName: "内存",
    optionValues: ["64G", "128G", "256G"],
  },
];
const specMappers: SpecMapperType[] = [
  {
    specCombination: ["紫色", "套餐一", "64G"],
    skuId: "1714881799060066305",
  },
  {
    specCombination: ["紫色", "套餐一", "128G"],
    skuId: "1714881799060066306",
  },
  {
    specCombination: ["紫色", "套餐一", "128G"],
    skuId: "1714881799060066307",
  },
  {
    specCombination: ["紫色", "套餐二", "128G"],
    skuId: "1714881799060066308",
  },
  {
    specCombination: ["黑色", "套餐三", "256G"],
    skuId: "1714881799060066309",
  },
];

export function SkuSelector() {
  const specAdjoinMatrix = new SpecAdjoinMatrix(specOptions, specMappers);
  const [selectedSpec, setSelectedSpec] = useState(
    Array(specOptions.length).fill(""),
  );

  const availableSpecOptions =
    specAdjoinMatrix.getAvailableSpecOptions(selectedSpec);

  const selectedSku = selectedSpec.every(Boolean)
    ? specMappers.find((item) =>
        item.specCombination.every(
          (value, index) => value === selectedSpec[index],
        ),
      )
    : null;

  const handleClick = (
    isAvailable: boolean,
    optionValue: string,
    index: number,
  ) => {
    if (selectedSpec[index] !== optionValue && !isAvailable) return;
    selectedSpec[index] =
      selectedSpec[index] === optionValue ? "" : optionValue;
    setSelectedSpec([...selectedSpec]);
  };

  console.log("render: ", selectedSpec);
  return (
    <div className="m-6 space-y-6 bg-gray-50 max-w-2xl mx-auto">
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6 border-0">
        {specOptions.map(({ specName, specKey, optionValues }, index) => (
          <div className="mb-6 last:mb-0" key={specKey}>
            <p className="font-semibold mb-2 text-lg">{specName}</p>
            <div className="flex gap-2 flex-wrap">
              {optionValues.map((optionValue) => {
                const isSelected = selectedSpec.includes(optionValue);
                const isAvailable = availableSpecOptions.includes(optionValue);
                return (
                  <button
                    type="button"
                    key={optionValue}
                    onClick={() => handleClick(isAvailable, optionValue, index)}
                    className={`px-3 py-2 rounded-md border border-gray-300 ${isSelected ? "bg-blue-500 text-white border-blue-500" : ""} ${!isAvailable ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200" : ""}`}
                  >
                    {optionValue}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6 border-0">
        <p className="font-semibold mb-2 text-lg">当前选中的规格：</p>
        <p className="text-sm text-gray-600">{JSON.stringify(selectedSpec)}</p>
        <p className="mt-6 font-semibold mb-2 text-lg">匹配到的SKU：</p>
        <p className="text-sm text-gray-600">
          {selectedSku ? JSON.stringify(selectedSku) : "请选择完整的规格"}
        </p>
      </div>
    </div>
  );
}
