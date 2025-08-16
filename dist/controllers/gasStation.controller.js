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
exports.deleteGasStation = exports.updateGasStation = exports.getGasStationById = exports.getGasStations = exports.createGasStation = void 0;
const gasStationService = __importStar(require("../services/gasStation.service"));
const createGasStation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const gasStation = yield gasStationService.createGasStation(req.body);
        res.status(201).json(gasStation);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create gas station' });
    }
});
exports.createGasStation = createGasStation;
const getGasStations = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const gasStations = yield gasStationService.getGasStations();
        res.status(200).json(gasStations);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to get gas stations' });
    }
});
exports.getGasStations = getGasStations;
const getGasStationById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const gasStation = yield gasStationService.getGasStationById(Number(id));
        if (gasStation) {
            res.status(200).json(gasStation);
        }
        else {
            res.status(404).json({ error: 'Gas station not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to get gas station' });
    }
});
exports.getGasStationById = getGasStationById;
const updateGasStation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const gasStation = yield gasStationService.updateGasStation(Number(id), req.body);
        if (gasStation) {
            res.status(200).json(gasStation);
        }
        else {
            res.status(404).json({ error: 'Gas station not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update gas station' });
    }
});
exports.updateGasStation = updateGasStation;
const deleteGasStation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const gasStation = yield gasStationService.deleteGasStation(Number(id));
        if (gasStation) {
            res.status(200).json({ message: 'Gas station deleted successfully' });
        }
        else {
            res.status(404).json({ error: 'Gas station not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete gas station' });
    }
});
exports.deleteGasStation = deleteGasStation;
