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
exports.deleteDistrict = exports.updateDistrict = exports.getDistrictById = exports.getDistricts = exports.createDistrict = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const createDistrict = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.district.create({
        data,
    });
});
exports.createDistrict = createDistrict;
const getDistricts = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.district.findMany({
        include: {
            province: true,
        },
    });
});
exports.getDistricts = getDistricts;
const getDistrictById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.district.findUnique({
        where: { id },
        include: {
            province: true,
        },
    });
});
exports.getDistrictById = getDistrictById;
const updateDistrict = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.district.update({
        where: { id },
        data,
    });
});
exports.updateDistrict = updateDistrict;
const deleteDistrict = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.district.delete({
        where: { id },
    });
});
exports.deleteDistrict = deleteDistrict;
