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
exports.deleteManager = exports.updateManager = exports.getManagerById = exports.getManagers = exports.createManager = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const createManager = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.manager.create({
        data,
    });
});
exports.createManager = createManager;
const getManagers = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.manager.findMany();
});
exports.getManagers = getManagers;
const getManagerById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.manager.findUnique({
        where: { id },
    });
});
exports.getManagerById = getManagerById;
const updateManager = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.manager.update({
        where: { id },
        data,
    });
});
exports.updateManager = updateManager;
const deleteManager = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.manager.delete({
        where: { id },
    });
});
exports.deleteManager = deleteManager;
