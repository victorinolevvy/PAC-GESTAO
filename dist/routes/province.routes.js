"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("../controllers");
const router = (0, express_1.Router)();
const provinceController = new controllers_1.ProvinceController();
router.post('/provinces', provinceController.create);
router.get('/provinces', provinceController.findAll);
exports.default = router;
