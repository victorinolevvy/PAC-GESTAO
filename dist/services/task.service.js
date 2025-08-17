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
exports.applyFinesForOverdueBalances = exports.createMonthlyRentDebits = void 0;
const prisma_1 = require("../generated/prisma");
const transaction_service_1 = require("./transaction.service");
const prisma = new prisma_1.PrismaClient();
/**
 * Creates a DEBIT transaction for the monthly rent for all active gas stations.
 * This should be run on a schedule (e.g., on the 26th of each month).
 */
const createMonthlyRentDebits = () => __awaiter(void 0, void 0, void 0, function* () {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const gasStations = yield prisma.gasStation.findMany({
        include: {
            rents: {
                where: {
                    endDate: null, // Active rent
                },
            },
        },
    });
    let debitsCreated = 0;
    for (const station of gasStations) {
        const activeRent = station.rents[0];
        if (!activeRent) {
            continue;
        }
        // Check if a rent debit for this month already exists
        const existingDebit = yield prisma.transaction.findFirst({
            where: {
                gasStationId: station.id,
                type: prisma_1.TransactionType.DEBIT,
                description: `Aluguer Mensal - ${month}/${year}`,
            },
        });
        if (existingDebit) {
            continue;
        }
        yield prisma.transaction.create({
            data: {
                gasStationId: station.id,
                type: prisma_1.TransactionType.DEBIT,
                amount: activeRent.amount,
                description: `Aluguer Mensal - ${month}/${year}`,
                date: today,
            },
        });
        debitsCreated++;
    }
    console.log(`Created ${debitsCreated} monthly rent debits.`);
    return { debitsCreated };
});
exports.createMonthlyRentDebits = createMonthlyRentDebits;
/**
 * Applies fines for overdue payments based on the current balance.
 * This should be run on a schedule (e.g., daily after the 5th of the month).
 */
const applyFinesForOverdueBalances = () => __awaiter(void 0, void 0, void 0, function* () {
    const today = new Date();
    // Due date is the 5th of the current month. Fines can only be applied after this.
    const dueDateThisMonth = new Date(today.getFullYear(), today.getMonth(), 6);
    if (today < dueDateThisMonth) {
        console.log("Not yet past the due date for this month. No fines will be applied.");
        return { finesApplied: 0 };
    }
    const gasStations = yield prisma.gasStation.findMany();
    const fineConfigs = yield prisma.fineConfiguration.findMany({
        where: { isActive: true },
        orderBy: { daysAfterDueDate: 'asc' },
    });
    let finesApplied = 0;
    for (const station of gasStations) {
        const balance = yield (0, transaction_service_1.getGasStationBalance)(station.id);
        if (balance >= 0) {
            continue; // Account is not in debt
        }
        // We need to determine which month's rent is overdue.
        // Let's check for last month's rent debit.
        const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const lastMonthYear = lastMonth.getFullYear();
        const lastMonthMonth = lastMonth.getMonth() + 1;
        const rentDebit = yield prisma.transaction.findFirst({
            where: {
                gasStationId: station.id,
                type: prisma_1.TransactionType.DEBIT,
                description: `Aluguer Mensal - ${lastMonthMonth}/${lastMonthYear}`,
            }
        });
        if (!rentDebit) {
            // No rent debit found for last month, can't apply a fine for it.
            continue;
        }
        const daysOverdue = Math.floor((today.getTime() - dueDateThisMonth.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        // Find the latest applicable fine configuration
        const applicableFineConfig = fineConfigs
            .filter(config => daysOverdue >= config.daysAfterDueDate)
            .pop();
        if (!applicableFineConfig) {
            continue; // No fine rule for this level of delay
        }
        // Check if a fine for this period has already been applied
        const fineDescription = `Multa por atraso - ${lastMonthMonth}/${lastMonthYear}`;
        const existingFine = yield prisma.transaction.findFirst({
            where: {
                gasStationId: station.id,
                type: prisma_1.TransactionType.DEBIT,
                description: fineDescription,
            },
        });
        if (existingFine) {
            continue; // Fine already applied for this period
        }
        const fineAmount = rentDebit.amount * (applicableFineConfig.percentage / 100);
        yield prisma.transaction.create({
            data: {
                gasStationId: station.id,
                type: prisma_1.TransactionType.DEBIT,
                amount: fineAmount,
                description: fineDescription,
                date: today,
            },
        });
        finesApplied++;
    }
    console.log(`Applied ${finesApplied} fines for overdue balances.`);
    return { finesApplied };
});
exports.applyFinesForOverdueBalances = applyFinesForOverdueBalances;
