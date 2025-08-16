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
exports.generatePaymentsPdf = void 0;
const prisma_1 = require("../generated/prisma");
const pdfkit_1 = __importDefault(require("pdfkit"));
const prisma = new prisma_1.PrismaClient();
const generatePaymentsPdf = (_a) => __awaiter(void 0, [_a], void 0, function* ({ startDate, endDate, gasStationId, }) {
    const where = {};
    if (startDate)
        where.paymentDate = Object.assign(Object.assign({}, where.paymentDate), { gte: startDate });
    if (endDate)
        where.paymentDate = Object.assign(Object.assign({}, where.paymentDate), { lte: endDate });
    if (gasStationId)
        where.gasStationId = gasStationId;
    const payments = yield prisma.payment.findMany({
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
    const doc = new pdfkit_1.default({ margin: 50 });
    generateHeader(doc);
    generatePaymentsTable(doc, payments);
    generateFooter(doc);
    return doc;
});
exports.generatePaymentsPdf = generatePaymentsPdf;
function generateHeader(doc) {
    doc
        .fontSize(20)
        .text('Relatório de Pagamentos', { align: 'center' })
        .moveDown();
}
function generatePaymentsTable(doc, payments) {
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
function generateFooter(doc) {
    doc
        .fontSize(10)
        .text('Relatório gerado pela plataforma PAC-GESTAO.', 50, 700, {
        align: 'center',
        width: 500,
    });
}
