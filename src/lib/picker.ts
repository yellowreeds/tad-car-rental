// The brand tiles of the front-page picker, in the order the CEO drew them. `id` is the English brand name used in the data.
export type Tile = { id: string; ko: string; en: string };

export const pickerBrands: Record<"domestic" | "imported" | "commercial", Tile[]> = {
  domestic: [
    { id: "Hyundai", ko: "현대", en: "Hyundai" },
    { id: "Kia", ko: "기아", en: "Kia" },
    { id: "Genesis", ko: "제네시스", en: "Genesis" },
    { id: "KG Mobility", ko: "KG모빌리티", en: "KG Mobility" },
    { id: "Renault", ko: "르노", en: "Renault" },
    { id: "Chevrolet", ko: "쉐보레", en: "Chevrolet" },
  ],
  imported: [
    { id: "Mercedes-Benz", ko: "벤츠", en: "Mercedes-Benz" },
    { id: "BMW", ko: "BMW", en: "BMW" },
    { id: "Lexus", ko: "렉서스", en: "Lexus" },
    { id: "Audi", ko: "아우디", en: "Audi" },
    { id: "Volvo", ko: "볼보", en: "Volvo" },
    { id: "Tesla", ko: "테슬라", en: "Tesla" },
  ],
  commercial: [
    { id: "Hyundai", ko: "현대", en: "Hyundai" },
    { id: "Tata Daewoo", ko: "타타대우", en: "Tata Daewoo" },
    { id: "Mercedes-Benz", ko: "벤츠", en: "Mercedes-Benz" },
    { id: "Volvo", ko: "볼보", en: "Volvo" },
  ],
};
