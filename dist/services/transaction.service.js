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
exports.getGasStationBalance = exports.createCreditTransaction = exports.getAllTransactions = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const getAllTransactions = (_a) => __awaiter(void 0, [_a], void 0, function* ({ gasStationId }) {
    return prisma.transaction.findMany({
        where: {
            gasStationId,
        },
        orderBy: {
            date: 'desc',
        },
    });
});
exports.getAllTransactions = getAllTransactions;
const createCreditTransaction = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.transaction.create({
        data: Object.assign(Object.assign({}, data), { type: prisma_1.TransactionType.CREDIT }),
    });
});
exports.createCreditTransaction = createCreditTransaction;
const getGasStationBalance = (gasStationId) => __awaiter(void 0, void 0, void 0, function* () {
    const { _sum: credits } = yield prisma.transaction.aggregate({
        _sum: { amount: true },
        where: { gasStationId, type: prisma_1.TransactionType.CREDIT },
    });
    const { _sum: debits } = yield prisma.transaction.aggregate({
        _sum: { amount: true },
        where: { gasStationId, type: prisma_1.TransactionType.DEBIT },
    });
    const balance = ((credits === null || credits === void 0 ? void 0 : credits.amount) || 0) - ((debits === null || debits === void 0 ? void 0 : debits.amount) || 0);
    return balance;
});
exports.getGasStationBalance = getGasStationBalance;
