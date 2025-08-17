import { PrismaClient, TransactionType } from '../generated/prisma';
import PDFDocument from 'pdfkit';
import { getGasStationBalance } from './transaction.service';

const prisma = new PrismaClient();

export const generateTransactionReportPDF = async (gasStationId: number): Promise<Buffer> => {
    const gasStation = await prisma.gasStation.findUnique({
        where: { id: gasStationId },
        include: {
            transactions: {
                orderBy: {
                    date: 'asc'
                }
            }
        }
    });

    if (!gasStation) {
        throw new Error('Gas station not found');
    }

    const balance = await getGasStationBalance(gasStationId);

    const doc = new PDFDocument({ margin: 50 });
    const buffers: Buffer[] = [];
    doc.on('data', buffers.push.bind(buffers));

    // Header
    doc.fontSize(20).text(`Transaction Report for ${gasStation.name}`, { align: 'center' });
    doc.moveDown();

    // Summary
    doc.fontSize(14).text('Summary', { underline: true });
    doc.fontSize(12).text(`Report Generation Date: ${new Date().toLocaleDateString()}`);
    doc.text(`Current Balance: ${balance.toFixed(2)} MZN`);
    doc.moveDown(2);

    // Table Header
    const tableTop = doc.y;
    doc.fontSize(12);
    const headers = ['Date', 'Description', 'Type', 'Amount (MZN)'];
    const columnWidths = [100, 250, 80, 100];
    let startX = 50;

    doc.font('Helvetica-Bold');
    headers.forEach((header, i) => {
        doc.text(header, startX, tableTop, { width: columnWidths[i], align: 'left' });
        startX += columnWidths[i];
    });
    doc.font('Helvetica');
    doc.moveDown();
    const tableBottom = doc.y;
    doc.strokeColor("#aaaaaa").moveTo(50, tableBottom).lineTo(550, tableBottom).stroke();


    // Table Rows
    gasStation.transactions.forEach(transaction => {
        const rowY = doc.y + 5;
        startX = 50;
        const rowData = [
            new Date(transaction.date).toLocaleDateString(),
            transaction.description,
            transaction.type,
            transaction.amount.toFixed(2)
        ];

        rowData.forEach((cell, i) => {
            const color = transaction.type === TransactionType.CREDIT ? 'green' : 'red';
            doc.fillColor(color).text(cell, startX, rowY, { width: columnWidths[i], align: 'left' });
            startX += columnWidths[i];
        });
        doc.fillColor('black'); // Reset color
        doc.moveDown();
        const lineY = doc.y + 2;
        doc.strokeColor("#dddddd").moveTo(50, lineY).lineTo(550, lineY).stroke();
    });

    doc.end();

    return new Promise((resolve, reject) => {
        doc.on('end', () => resolve(Buffer.concat(buffers)));
        doc.on('error', reject);
    });
};