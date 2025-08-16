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
exports.deleteAdministrativePost = exports.updateAdministrativePost = exports.getAdministrativePostById = exports.getAdministrativePosts = exports.createAdministrativePost = void 0;
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const createAdministrativePost = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.administrativePost.create({
        data,
    });
});
exports.createAdministrativePost = createAdministrativePost;
const getAdministrativePosts = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.administrativePost.findMany({
        include: {
            district: true,
        },
    });
});
exports.getAdministrativePosts = getAdministrativePosts;
const getAdministrativePostById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.administrativePost.findUnique({
        where: { id },
        include: {
            district: true,
        },
    });
});
exports.getAdministrativePostById = getAdministrativePostById;
const updateAdministrativePost = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.administrativePost.update({
        where: { id },
        data,
    });
});
exports.updateAdministrativePost = updateAdministrativePost;
const deleteAdministrativePost = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.administrativePost.delete({
        where: { id },
    });
});
exports.deleteAdministrativePost = deleteAdministrativePost;
