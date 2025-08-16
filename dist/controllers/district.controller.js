"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
const districtService = __importStar(require("../services/district.service"));
const createDistrict = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const district = yield districtService.createDistrict(req.body);
        res.status(201).json(district);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create district' });
    }
});
exports.createDistrict = createDistrict;
const getDistricts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const districts = yield districtService.getDistricts();
        res.status(200).json(districts);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to get districts' });
    }
});
exports.getDistricts = getDistricts;
const getDistrictById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const district = yield districtService.getDistrictById(Number(id));
        if (district) {
            res.status(200).json(district);
        }
        else {
            res.status(404).json({ error: 'District not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to get district' });
    }
});
exports.getDistrictById = getDistrictById;
const updateDistrict = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const district = yield districtService.updateDistrict(Number(id), req.body);
        if (district) {
            res.status(200).json(district);
        }
        else {
            res.status(404).json({ error: 'District not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update district' });
    }
});
exports.updateDistrict = updateDistrict;
const deleteDistrict = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const district = yield districtService.deleteDistrict(Number(id));
        if (district) {
            res.status(200).json({ message: 'District deleted successfully' });
        }
        else {
            res.status(404).json({ error: 'District not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete district' });
    }
});
exports.deleteDistrict = deleteDistrict;
