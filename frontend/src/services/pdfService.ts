// services/pdfService.ts
import { jsPDF } from "jspdf";
import type {Section} from "../hooks/useSections";

export const downloadSectionAsPDF = (section: Section, index: number) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text(`Section ${index + 1}: ${section.nom}`, 20, 30);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");

  const splitContent = doc.splitTextToSize(section.contenu, 170);
  const pageHeight = doc.internal.pageSize.height;
  const marginTop = 50;
  const marginBottom = 20;
  const lineHeight = 7;
  const maxLinesPerPage = Math.floor((pageHeight - marginTop - marginBottom) / lineHeight);

  let currentY = marginTop;
  let currentPage = 1;

  for (let i = 0; i < splitContent.length; i++) {
    if (i > 0 && i % maxLinesPerPage === 0) {
      doc.addPage();
      currentPage++;
      currentY = 20;
    }

    doc.text(splitContent[i], 20, currentY);
    currentY += lineHeight;
  }

  const fileName = `Section_${index + 1}_${section.nom.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`;
  doc.save(fileName);
};
