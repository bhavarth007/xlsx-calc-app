import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CalculationData, CalculationResult, ProductRow } from '../types/calculation';

export function exportToPDF(data: CalculationData, result: CalculationResult) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const primaryColor: [number, number, number] = [15, 23, 42]; // Slate 900
  const accentColor: [number, number, number] = [37, 99, 235]; // Royal Blue

  // Title & Header Banner
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 20, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(data.title || 'PRODUCTION CALCULATION REPORT', 14, 13);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, 130, 13);

  let currentY = 26;

  // Function to build product tables
  const buildProductRows = (products: ProductRow[], amounts: number[]) => {
    return (products || []).map((p, i) => [
      p.quality || '-',
      p.qty !== null && p.qty !== undefined ? p.qty.toString() : '-',
      p.rate !== null && p.rate !== undefined ? p.rate.toString() : '-',
      amounts[i] ? amounts[i].toFixed(2) : '0.00',
    ]);
  };

  // Section 1: PART A 75% & PART B PRODUCTS
  doc.setTextColor(...accentColor);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('PART A 75% (Epoxy Resin 75%)', 14, currentY);
  doc.text('PART B PRODUCTS', 110, currentY);

  currentY += 3;

  const partA75Rows = buildProductRows(data.partA75.products, result.partA75.productAmounts);
  partA75Rows.push(['TOTAL', result.partA75.totalQty.toString(), '', result.partA75.totalAmount.toFixed(2)]);

  const partBRows = buildProductRows(data.partB.products, result.partB.productAmounts);
  partBRows.push(['TOTAL', result.partB.totalQty.toString(), '', result.partB.totalAmount.toFixed(2)]);

  autoTable(doc, {
    startY: currentY,
    margin: { left: 14, right: 108 },
    head: [['QUALITY', 'QTY', 'RATE', 'AMOUNT']],
    body: partA75Rows,
    theme: 'grid',
    headStyles: { fillColor: primaryColor, textColor: 255, fontStyle: 'bold', fontSize: 8 },
    styles: { fontSize: 7.5, cellPadding: 1.5 },
    columnStyles: { 0: { cellWidth: 35 }, 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' } },
  });

  const partA75FinalY = (doc as any).lastAutoTable.finalY;

  autoTable(doc, {
    startY: currentY,
    margin: { left: 110, right: 14 },
    head: [['QUALITY', 'QTY', 'RATE', 'AMOUNT']],
    body: partBRows,
    theme: 'grid',
    headStyles: { fillColor: primaryColor, textColor: 255, fontStyle: 'bold', fontSize: 8 },
    styles: { fontSize: 7.5, cellPadding: 1.5 },
    columnStyles: { 0: { cellWidth: 35 }, 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' } },
  });

  const partBFinalY = (doc as any).lastAutoTable.finalY;
  currentY = Math.max(partA75FinalY, partBFinalY) + 6;

  // Section 2: PART A 55% PRODUCTS
  doc.setTextColor(...accentColor);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('PART A 55% (Epoxy Resin 55%)', 14, currentY);

  currentY += 3;

  const partA55Rows = buildProductRows(data.partA55.products, result.partA55.productAmounts);
  partA55Rows.push(['TOTAL', result.partA55.totalQty.toString(), '', result.partA55.totalAmount.toFixed(2)]);

  autoTable(doc, {
    startY: currentY,
    margin: { left: 14, right: 108 },
    head: [['QUALITY', 'QTY', 'RATE', 'AMOUNT']],
    body: partA55Rows,
    theme: 'grid',
    headStyles: { fillColor: primaryColor, textColor: 255, fontStyle: 'bold', fontSize: 8 },
    styles: { fontSize: 7.5, cellPadding: 1.5 },
    columnStyles: { 0: { cellWidth: 35 }, 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' } },
  });

  currentY = (doc as any).lastAutoTable.finalY + 6;

  // Section 3: RECOVER SECTIONS
  doc.setTextColor(...accentColor);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('PART A RECOVER (75% / 55%)', 14, currentY);
  doc.text('PART B RECOVER', 110, currentY);

  currentY += 3;

  const partARecoverRows = buildProductRows(data.partA75.recovery, result.partA75.recoveryAmounts);
  partARecoverRows.push(['TOTAL', result.partA75.recoverTotalQty.toString(), '', result.partA75.recoverTotalAmount.toFixed(2)]);

  const partBRecoverRows = buildProductRows(data.partB.recovery, result.partB.recoveryAmounts);
  partBRecoverRows.push(['TOTAL', result.partB.recoverTotalQty.toString(), '', result.partB.recoverTotalAmount.toFixed(2)]);

  autoTable(doc, {
    startY: currentY,
    margin: { left: 14, right: 108 },
    head: [['QUALITY', 'QTY', 'RATE', 'AMOUNT']],
    body: partARecoverRows,
    theme: 'grid',
    headStyles: { fillColor: primaryColor, textColor: 255, fontStyle: 'bold', fontSize: 8 },
    styles: { fontSize: 7.5, cellPadding: 1.5 },
    columnStyles: { 0: { cellWidth: 35 }, 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' } },
  });

  const recoverAFinalY = (doc as any).lastAutoTable.finalY;

  autoTable(doc, {
    startY: currentY,
    margin: { left: 110, right: 14 },
    head: [['QUALITY', 'QTY', 'RATE', 'AMOUNT']],
    body: partBRecoverRows,
    theme: 'grid',
    headStyles: { fillColor: primaryColor, textColor: 255, fontStyle: 'bold', fontSize: 8 },
    styles: { fontSize: 7.5, cellPadding: 1.5 },
    columnStyles: { 0: { cellWidth: 35 }, 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' } },
  });

  const recoverBFinalY = (doc as any).lastAutoTable.finalY;
  currentY = Math.max(recoverAFinalY, recoverBFinalY) + 8;

  // Section 4: SUMMARY & RATES TABLE
  doc.setTextColor(...primaryColor);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('CALCULATION SUMMARY & RATES', 14, currentY);

  currentY += 4;

  const summaryBody = [
    ['OUT PUT QTY', result.partA75.outputQty.toFixed(2), result.partA55.outputQty.toFixed(2), result.partB.outputQty.toFixed(2)],
    ['OUT PUT AMOUNT', result.partA75.outputAmount.toFixed(2), result.partA55.outputAmount.toFixed(2), result.partB.outputAmount.toFixed(2)],
    ['REAL OUT PUT', result.partA75.realOutput.toFixed(2), result.partA55.realOutput.toFixed(2), result.partB.realOutput.toFixed(2)],
    ['LOSS', result.partA75.loss.toFixed(2), result.partA55.loss.toFixed(2), result.partB.loss.toFixed(2)],
    ['CALCULATED RATE', result.partA75.rate.toFixed(2), result.partA55.rate.toFixed(2), result.partB.rate.toFixed(2)],
  ];

  autoTable(doc, {
    startY: currentY,
    margin: { left: 14, right: 14 },
    head: [['METRIC', 'PART A 75%', 'PART A 55%', 'PART B']],
    body: summaryBody,
    theme: 'striped',
    headStyles: { fillColor: primaryColor, textColor: 255, fontStyle: 'bold' },
    styles: { fontSize: 8.5, cellPadding: 2 },
    columnStyles: { 0: { fontStyle: 'bold' }, 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' } },
  });

  currentY = (doc as any).lastAutoTable.finalY + 8;

  // FINAL NET RATE BANNERS
  const roundedNetRate75 = Math.round(result.netRate75);
  const roundedNetRate55 = Math.round(result.netRate55);

  doc.setFillColor(37, 99, 235);
  doc.rect(14, currentY, 88, 14, 'F');
  doc.rect(108, currentY, 88, 14, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('NET RATE (75%):', 18, currentY + 9);
  doc.setFontSize(13);
  doc.text(roundedNetRate75.toFixed(2), 96, currentY + 9, { align: 'right' });

  doc.setFontSize(10);
  doc.text('NET RATE (55%):', 112, currentY + 9);
  doc.setFontSize(13);
  doc.text(roundedNetRate55.toFixed(2), 190, currentY + 9, { align: 'right' });

  doc.save(`${data.title || 'calculation_report'}.pdf`);
}
