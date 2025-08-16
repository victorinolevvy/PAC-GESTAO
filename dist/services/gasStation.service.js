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
exports.deleteGasStation = exports.updateGasStation = exports.getGasStationById = exports.getGasStations = exports.createGasStation = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const createGasStation = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.gasStation.create({
        data,
    });
});
exports.createGasStation = createGasStation;
const getGasStations = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.gasStation.findMany({
        include: {
            administrativePost: true,
        },
    });
});
exports.getGasStations = getGasStations;
const getGasStationById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.gasStation.findUnique({
        where: { id },
        include: {
            administrativePost: true,
        },
    });
});
exports.getGasStationById = getGasStationById;
const updateGasStation = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.gasStation.update({
        where: { id },
        data,
    });
});
exports.updateGasStation = updateGasStation;
const deleteGasStation = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.gasStation.delete({
        where: { id },
    });
});
exports.deleteGasStation = deleteGasStation;
