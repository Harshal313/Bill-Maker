const numericFields = [
  "net_fruit_kg",
  "box_kg",
  "leaf_kg",
  "c_class_kg",
  "seven_percent_kg",
  "rate_per_kg",
  "deduction_amount",
];

const numberValue = (value) => {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const roundToTwo = (value) => Math.round(value * 100) / 100;

export const generateChallanNo = () => `${Math.floor(100 + Math.random() * 900)}`;

export const createInitialBillData = () => ({
  challan_no: generateChallanNo(),
  customer_name: "",
  city: "",
  date: new Date().toISOString().split("T")[0],
  vehicle_number: "",
  net_fruit_kg: "0",
  box_kg: "0",
  leaf_kg: "0",
  c_class_kg: "0",
  seven_percent_kg: "0",
  rate_per_kg: "0",
  deduction_amount: "0",
  template_mode: "classic",
});

export const computeTotals = (billData) => {
  const netFruit = numberValue(billData.net_fruit_kg);
  const boxKg = numberValue(billData.box_kg);
  const leafKg = numberValue(billData.leaf_kg);
  const cClassKg = numberValue(billData.c_class_kg);
  const sevenPercentKg = numberValue(billData.seven_percent_kg);
  const rate = numberValue(billData.rate_per_kg);
  const deduction = numberValue(billData.deduction_amount);

  const subtotal_kg = Math.max(roundToTwo(netFruit - boxKg - leafKg), 0);
  const total_kg = roundToTwo(subtotal_kg + cClassKg + sevenPercentKg);
  const gross_amount = roundToTwo(total_kg * rate);
  const total_amount = Math.max(roundToTwo(gross_amount - deduction), 0);

  return { subtotal_kg, total_kg, gross_amount, total_amount };
};

export const toPayload = (billData, templateMode) => ({
  ...billData,
  template_mode: templateMode,
  ...Object.fromEntries(numericFields.map((field) => [field, numberValue(billData[field])])),
});

export const toEditableData = (bill) => ({
  ...bill,
  date: bill.date?.slice(0, 10) || new Date().toISOString().split("T")[0],
  ...Object.fromEntries(numericFields.map((field) => [field, `${bill[field] ?? 0}`])),
});