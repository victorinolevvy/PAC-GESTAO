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
exports.deleteRent = exports.updateRent = exports.createRent = exports.getRentById = exports.getAllRents = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const getAllRents = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.rent.findMany({
        include: {
            gasStation: true,
        },
    });
});
exports.getAllRents = getAllRents;
const getRentById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.rent.findUnique({
        where: { id },
        include: {
            gasStation: true,
        },
    });
});
exports.getRentById = getRentById;
const createRent = (data) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const gasStationId = (_b = (_a = data.gasStation) === null || _a === void 0 ? void 0 : _a.connect) === null || _b === void 0 ? void 0 : _b.id;
    if (!gasStationId) {
        throw new Error('gasStationId must be provided when creating a Rent');
    }
    return prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
        const currentActive = yield tx.rent.findFirst({
            where: {
                gasStationId: gasStationId,
                endDate: null,
            },
        });
        if (currentActive) {
            yield tx.rent.update({
                where: { id: currentActive.id },
                data: { endDate: new Date() },
            });
        }
        return tx.rent.create({
            data,
        });
    }));
});
exports.createRent = createRent;
const updateRent = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.rent.update({
        where: { id },
        data,
    });
});
exports.updateRent = updateRent;
const deleteRent = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.rent.delete({
        where: { id },
    });
});
exports.deleteRent = deleteRent;
