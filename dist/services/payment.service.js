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
exports.deletePayment = exports.addPaymentProof = exports.updatePayment = exports.createPayment = exports.getPaymentById = exports.getAllPayments = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const getAllPayments = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.payment.findMany({
        include: {
            gasStation: true,
            stationManager: true,
            fine: true,
        },
    });
});
exports.getAllPayments = getAllPayments;
const getPaymentById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.payment.findUnique({
        where: { id },
        include: {
            gasStation: true,
            stationManager: true,
            fine: true,
        },
    });
});
exports.getPaymentById = getPaymentById;
const createPayment = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.payment.create({
        data,
    });
});
exports.createPayment = createPayment;
const updatePayment = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.payment.update({
        where: { id },
        data,
    });
});
exports.updatePayment = updatePayment;
const addPaymentProof = (_a) => __awaiter(void 0, [_a], void 0, function* ({ paymentId, proofFileName, }) {
    const payment = yield prisma.payment.update({
        where: { id: paymentId },
        data: {
            paymentProofUrl: proofFileName,
        },
    });
    return payment;
});
exports.addPaymentProof = addPaymentProof;
const deletePayment = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.payment.delete({
        where: { id },
    });
});
exports.deletePayment = deletePayment;
