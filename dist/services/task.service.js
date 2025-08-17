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
        orderBy: { daysAfterDueDate: 'desc' }, // Start with the highest tier
    });
    if (fineConfigs.length === 0) {
        console.log("No active fine configurations found. No fines will be applied.");
        return { finesApplied: 0 };
    }
    let finesApplied = 0;
    for (const station of gasStations) {
        const balance = yield (0, transaction_service_1.getGasStationBalance)(station.id);
        if (balance >= 0) {
            continue; // Account is not in debt
        }
        // Correctly identify the principal debt by finding last month's rent debit.
        const lastMonth = new Date();
        lastMonth.setMonth(lastMonth.getMonth() - 1);
        const rentDebitDescription = `Aluguer Mensal - ${lastMonth.getMonth() + 1}/${lastMonth.getFullYear()}`;
        const rentDebit = yield prisma.transaction.findFirst({
            where: {
                gasStationId: station.id,
                type: prisma_1.TransactionType.DEBIT,
                description: rentDebitDescription,
            },
        });
        if (!rentDebit) {
            console.log(`No rent debit matching '${rentDebitDescription}' found for station ${station.id}. Skipping fine.`);
            continue; // No principal debt found for last month
        }
        const principalDebt = rentDebit.amount;
        // Due date for last month's rent was the 5th of the current month.
        const daysOverdue = today.getDate() - 5;
        if (daysOverdue <= 0) {
            continue;
        }
        // Find the highest applicable fine tier that hasn't been applied yet.
        for (const fineConfig of fineConfigs) {
            if (daysOverdue >= fineConfig.daysAfterDueDate) {
                const fineDescription = `Multa por ${fineConfig.daysAfterDueDate} dias de atraso`;
                // Check if this specific fine has already been applied this month
                const existingFine = yield prisma.transaction.findFirst({
                    where: {
                        gasStationId: station.id,
                        type: prisma_1.TransactionType.DEBIT,
                        description: fineDescription,
                        date: {
                            gte: new Date(today.getFullYear(), today.getMonth(), 1),
                        },
                    },
                });
                if (!existingFine) {
                    // Calculate fine based on the principal debt, not the total balance
                    const fineAmount = principalDebt * (fineConfig.percentage / 100);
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
                    // Break after applying the highest applicable fine to avoid multiple fines on the same day
                    break;
                }
                else {
                    // If the highest tier fine was already applied, don't apply lower tiers.
                    break;
                }
            }
        }
    }
    console.log(`Applied ${finesApplied} fines for overdue balances.`);
    return { finesApplied };
});
exports.applyFinesForOverdueBalances = applyFinesForOverdueBalances;
