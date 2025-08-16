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
exports.deleteFine = exports.updateFine = exports.createFine = exports.getFineById = exports.getAllFines = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const getAllFines = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.fine.findMany({
        include: {
            gasStation: true,
            payment: true,
        },
    });
});
exports.getAllFines = getAllFines;
const getFineById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.fine.findUnique({
        where: { id },
        include: {
            gasStation: true,
            payment: true,
        },
    });
});
exports.getFineById = getFineById;
const createFine = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.fine.create({
        data,
    });
});
exports.createFine = createFine;
const updateFine = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.fine.update({
        where: { id },
        data,
    });
});
exports.updateFine = updateFine;
const deleteFine = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.fine.delete({
        where: { id },
    });
});
exports.deleteFine = deleteFine;
