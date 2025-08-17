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
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactionReport = void 0;
const report_service_1 = require("../services/report.service");
const getTransactionReport = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { gasStationId } = req.params;
        if (!gasStationId) {
            return res.status(400).json({ message: 'Gas Station ID is required' });
        }
        const pdfBuffer = yield (0, report_service_1.generateTransactionReportPDF)(parseInt(gasStationId, 10));
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=transaction_report_${gasStationId}_${Date.now()}.pdf`);
        res.send(pdfBuffer);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to generate report', error: error.message });
    }
});
exports.getTransactionReport = getTransactionReport;
