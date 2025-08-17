"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTransactionReportPDF = void 0;
const prisma_1 = require("../generated/prisma");
const pdfkit_1 = __importDefault(require("pdfkit"));
const transaction_service_1 = require("./transaction.service");
const prisma = new prisma_1.PrismaClient();
const generateTransactionReportPDF = (gasStationId) => __awaiter(void 0, void 0, void 0, function* () {
    const gasStation = yield prisma.gasStation.findUnique({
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
    const balance = yield (0, transaction_service_1.getGasStationBalance)(gasStationId);
    const doc = new pdfkit_1.default({ margin: 50 });
    const buffers = [];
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
            const color = transaction.type === prisma_1.TransactionType.CREDIT ? 'green' : 'red';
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
});
exports.generateTransactionReportPDF = generateTransactionReportPDF;
