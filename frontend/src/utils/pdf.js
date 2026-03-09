import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

export const downloadBillAsPdf = async (element, fileName) => {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const imageData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a5",
  });

  pdf.addImage(imageData, "PNG", 0, 0, 148, 210);
  pdf.save(fileName);
};