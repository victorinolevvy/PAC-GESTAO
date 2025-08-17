import { Request, Response } from 'express';
import { createMonthlyRentDebits, applyFinesForOverdueBalances } from '../services/task.service';

export const runTasks = async (req: Request, res: Response) => {
    try {
        console.log('Starting scheduled tasks...');
        
        // It's better to separate these tasks if they have different schedules
        // For now, running them together for demonstration
        
        const rentResult = await createMonthlyRentDebits();
        console.log('Monthly rent debit task finished.');

        const fineResult = await applyFinesForOverdueBalances();
        console.log('Apply fines task finished.');

        res.status(200).json({
            message: 'Scheduled tasks executed successfully.',
            rentDebitsCreated: rentResult.debitsCreated,
            finesApplied: fineResult.finesApplied
        });
    } catch (error: any) {
        console.error('Error running scheduled tasks:', error);
        res.status(500).json({ message: 'Failed to execute scheduled tasks', error: error.message });
    }
};
