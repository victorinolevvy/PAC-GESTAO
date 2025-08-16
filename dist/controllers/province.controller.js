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
exports.ProvinceController = void 0;
const province_service_1 = require("../services/province.service");
const provinceService = new province_service_1.ProvinceService();
class ProvinceController {
    create(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const province = yield provinceService.create(req.body);
                res.status(201).json(province);
            }
            catch (error) {
                res.status(500).json({ error: 'Failed to create province' });
            }
        });
    }
    findAll(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const provinces = yield provinceService.findAll();
                res.status(200).json(provinces);
            }
            catch (error) {
                res.status(500).json({ error: 'Failed to fetch provinces' });
            }
        });
    }
}
exports.ProvinceController = ProvinceController;
