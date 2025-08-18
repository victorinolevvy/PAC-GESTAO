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
exports.runTasks = void 0;
const task_service_1 = require("../services/task.service");
const runTasks = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log('Starting scheduled tasks...');
        // It's better to separate these tasks if they have different schedules
        // For now, running them together for demonstration
        const rentResult = yield (0, task_service_1.createMonthlyRentDebits)();
        console.log('Monthly rent debit task finished.');
        const fineResult = yield (0, task_service_1.applyFinesForOverdueBalances)();
        console.log('Apply fines task finished.');
        res.status(200).json({
            message: 'Scheduled tasks executed successfully.',
            rentDebitsCreated: rentResult.debitsCreated,
            finesApplied: fineResult.finesApplied
        });
    }
    catch (error) {
        console.error('Error running scheduled tasks:', error);
        res.status(500).json({ message: 'Failed to execute scheduled tasks', error: error.message });
    }
});
exports.runTasks = runTasks;
