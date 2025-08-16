import { Request, Response } from 'express';
import * as reportService from '../services/report.service';

export const generatePaymentsReport = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, gasStationId } = req.query;

    const pdfStream = await reportService.generatePaymentsPdf({
      startDate: startDate ? new Date(startDate as string) : undefined,
      endDate: endDate ? new Date(endDate as string) : undefined,
      gasStationId: gasStationId ? parseInt(gasStationId as string) : undefined,
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=payments-report.pdf');

    pdfStream.pipe(res);
    pdfStream.end();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
