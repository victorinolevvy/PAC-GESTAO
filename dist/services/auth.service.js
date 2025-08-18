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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginManager = exports.registerManager = void 0;
const prisma_1 = require("../generated/prisma");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const jwt_1 = require("../config/jwt");
const prisma = new prisma_1.PrismaClient();
const registerManager = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const hashedPassword = yield bcryptjs_1.default.hash(data.password, 10);
    const manager = yield prisma.manager.create({
        data: Object.assign(Object.assign({}, data), { password: hashedPassword }),
    });
    return manager;
});
exports.registerManager = registerManager;
const loginManager = (credentials) => __awaiter(void 0, void 0, void 0, function* () {
    const manager = yield prisma.manager.findUnique({
        where: { email: credentials.email },
    });
    if (!manager || !(yield bcryptjs_1.default.compare(credentials.password, manager.password))) {
        return null;
    }
    const { password } = manager, managerWithoutPassword = __rest(manager, ["password"]);
    // --- Garantir tipos corretos do segredo e do expiresIn ---
    const SECRET = jwt_1.jwtConfig.secret;
    if (!SECRET)
        throw new Error('JWT_SECRET não definido.');
    const options = {
        // força o tipo para o que o jsonwebtoken@9 espera
        expiresIn: jwt_1.jwtConfig.expiresIn,
    };
    const token = jsonwebtoken_1.default.sign({ id: manager.id, role: manager.role }, SECRET, options);
    return { token, manager: managerWithoutPassword };
});
exports.loginManager = loginManager;
