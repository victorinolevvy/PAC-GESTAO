import { Request, Response } from 'express';
import { generateTransactionReportPDF } from '../services/report.service';

export const getTransactionReport = async (req: Request, res: Response) => {
    try {
        const { gasStationId } = req.params;

        if (!gasStationId) {
            return res.status(400).json({ message: 'Gas Station ID is required' });
        }

        const pdfBuffer = await generateTransactionReportPDF(parseInt(gasStationId, 10));

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=transaction_report_${gasStationId}_${Date.now()}.pdf`);
        res.send(pdfBuffer);
    } catch (error: any) {
        res.status(500).json({ message: 'Failed to generate report', error: error.message });
    }
};
