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
exports.deleteFuelPrice = exports.updateFuelPrice = exports.createFuelPrice = exports.getFuelPriceById = exports.getAllFuelPrices = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const getAllFuelPrices = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.fuelPrice.findMany({
        include: {
            gasStation: true,
        },
    });
});
exports.getAllFuelPrices = getAllFuelPrices;
const getFuelPriceById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.fuelPrice.findUnique({
        where: { id },
        include: {
            gasStation: true,
        },
    });
});
exports.getFuelPriceById = getFuelPriceById;
const createFuelPrice = (data) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const gasStationId = (_b = (_a = data.gasStation) === null || _a === void 0 ? void 0 : _a.connect) === null || _b === void 0 ? void 0 : _b.id;
    const fuelType = data.fuelType;
    if (!gasStationId) {
        throw new Error('gasStationId must be provided when creating a FuelPrice');
    }
    return prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
        const currentActive = yield tx.fuelPrice.findFirst({
            where: {
                gasStationId: gasStationId,
                fuelType: fuelType,
                endDate: null,
            },
        });
        if (currentActive) {
            yield tx.fuelPrice.update({
                where: { id: currentActive.id },
                data: { endDate: new Date() },
            });
        }
        return tx.fuelPrice.create({
            data,
        });
    }));
});
exports.createFuelPrice = createFuelPrice;
const updateFuelPrice = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.fuelPrice.update({
        where: { id },
        data,
    });
});
exports.updateFuelPrice = updateFuelPrice;
const deleteFuelPrice = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.fuelPrice.delete({
        where: { id },
    });
});
exports.deleteFuelPrice = deleteFuelPrice;
