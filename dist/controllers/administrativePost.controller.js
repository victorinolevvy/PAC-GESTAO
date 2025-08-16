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
exports.deleteAdministrativePost = exports.updateAdministrativePost = exports.getAdministrativePostById = exports.getAdministrativePosts = exports.createAdministrativePost = void 0;
const administrativePostService = __importStar(require("../services/administrativePost.service"));
const createAdministrativePost = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const administrativePost = yield administrativePostService.createAdministrativePost(req.body);
        res.status(201).json(administrativePost);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create administrative post' });
    }
});
exports.createAdministrativePost = createAdministrativePost;
const getAdministrativePosts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const administrativePosts = yield administrativePostService.getAdministrativePosts();
        res.status(200).json(administrativePosts);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to get administrative posts' });
    }
});
exports.getAdministrativePosts = getAdministrativePosts;
const getAdministrativePostById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const administrativePost = yield administrativePostService.getAdministrativePostById(Number(id));
        if (administrativePost) {
            res.status(200).json(administrativePost);
        }
        else {
            res.status(404).json({ error: 'Administrative post not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to get administrative post' });
    }
});
exports.getAdministrativePostById = getAdministrativePostById;
const updateAdministrativePost = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const administrativePost = yield administrativePostService.updateAdministrativePost(Number(id), req.body);
        if (administrativePost) {
            res.status(200).json(administrativePost);
        }
        else {
            res.status(404).json({ error: 'Administrative post not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update administrative post' });
    }
});
exports.updateAdministrativePost = updateAdministrativePost;
const deleteAdministrativePost = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const administrativePost = yield administrativePostService.deleteAdministrativePost(Number(id));
        if (administrativePost) {
            res.status(200).json({ message: 'Administrative post deleted successfully' });
        }
        else {
            res.status(404).json({ error: 'Administrative post not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete administrative post' });
    }
});
exports.deleteAdministrativePost = deleteAdministrativePost;
