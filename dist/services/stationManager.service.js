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
exports.deleteStationManager = exports.updateStationManager = exports.createStationManager = exports.getStationManagerById = exports.getAllStationManagers = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const getAllStationManagers = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.stationManager.findMany({
        include: {
            manager: true,
            gasStation: true,
        },
    });
});
exports.getAllStationManagers = getAllStationManagers;
const getStationManagerById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.stationManager.findUnique({
        where: { id },
        include: {
            manager: true,
            gasStation: true,
        },
    });
});
exports.getStationManagerById = getStationManagerById;
const createStationManager = (data) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const gasStationId = (_b = (_a = data.gasStation) === null || _a === void 0 ? void 0 : _a.connect) === null || _b === void 0 ? void 0 : _b.id;
    if (!gasStationId) {
        throw new Error('gasStationId must be provided when creating a StationManager');
    }
    return prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
        const currentActive = yield tx.stationManager.findFirst({
            where: {
                gasStationId: gasStationId,
                endDate: null,
            },
        });
        if (currentActive) {
            yield tx.stationManager.update({
                where: { id: currentActive.id },
                data: { endDate: new Date() },
            });
        }
        return tx.stationManager.create({
            data,
        });
    }));
});
exports.createStationManager = createStationManager;
const updateStationManager = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.stationManager.update({
        where: { id },
        data,
    });
});
exports.updateStationManager = updateStationManager;
const deleteStationManager = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.stationManager.delete({
        where: { id },
    });
});
exports.deleteStationManager = deleteStationManager;
