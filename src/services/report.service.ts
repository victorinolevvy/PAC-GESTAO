import { PrismaClient, Payment } from '../generated/prisma';
import PDFDocument from 'pdfkit';

const prisma = new PrismaClient();

interface GeneratePaymentsPdfDTO {
  startDate?: Date;
  endDate?: Date;
  gasStationId?: number;
}

export const generatePaymentsPdf = async ({
  startDate,
  endDate,
  gasStationId,
}: GeneratePaymentsPdfDTO): Promise<PDFKit.PDFDocument> => {
  const where: any = {};
  if (startDate) where.paymentDate = { ...where.paymentDate, gte: startDate };
  if (endDate) where.paymentDate = { ...where.paymentDate, lte: endDate };
  if (gasStationId) where.gasStationId = gasStationId;

  const payments = await prisma.payment.findMany({
    where,
    include: {
      gasStation: true,
      stationManager: {
        include: {
          manager: true,
        },
      },
    },
    orderBy: {
      paymentDate: 'asc',
    },
  });

  const doc = new PDFDocument({ margin: 50 });

  generateHeader(doc);
  generatePaymentsTable(doc, payments);
  generateFooter(doc);

  return doc;
};

function generateHeader(doc: PDFKit.PDFDocument) {
  doc
    .fontSize(20)
    .text('Relatório de Pagamentos', { align: 'center' })
    .moveDown();
}

function generatePaymentsTable(doc: PDFKit.PDFDocument, payments: (Payment & { gasStation: any; stationManager: any; })[]) {
  const tableTop = 150;
  const itemTopMargin = 15;

  doc.font('Helvetica-Bold');
  const headers = ['Data', 'Posto', 'Gestor', 'Valor', 'Mês/Ano'];
  const columnWidths = [100, 120, 120, 80, 80];
  let startX = 50;

  headers.forEach((header, i) => {
    doc.text(header, startX, tableTop);
    startX += columnWidths[i];
  });

  doc.moveTo(50, tableTop + itemTopMargin).lineTo(550, tableTop + itemTopMargin).stroke();
  doc.font('Helvetica');

  let currentY = tableTop + itemTopMargin * 2;

  payments.forEach(payment => {
    startX = 50;
    const row = [
      new Date(payment.paymentDate).toLocaleDateString(),
      payment.gasStation.name,
      payment.stationManager.manager.name,
      payment.amount.toFixed(2),
      `${payment.month}/${payment.year}`,
    ];

    row.forEach((text, i) => {
      doc.text(text, startX, currentY);
      startX += columnWidths[i];
    });
    currentY += itemTopMargin * 2;
  });
}

function generateFooter(doc: PDFKit.PDFDocument) {
  doc
    .fontSize(10)
    .text('Relatório gerado pela plataforma PAC-GESTAO.', 50, 700, {
      align: 'center',
      width: 500,
    });
}
