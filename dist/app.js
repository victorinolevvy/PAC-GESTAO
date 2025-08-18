"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes_1 = require("./routes");
const multer_1 = __importDefault(require("./config/multer"));
const auth_middleware_1 = require("./middleware/auth.middleware");
const app = (0, express_1.default)();
const port = 3000;
app.use(express_1.default.json());
app.use('/files', express_1.default.static(multer_1.default.directory));
app.use('/auth', routes_1.authRoutes);
app.use(auth_middleware_1.authenticate);
app.use('/provinces', routes_1.provinceRoutes);
app.use('/districts', routes_1.districtRoutes);
app.use('/administrative-posts', routes_1.administrativePostRoutes);
app.use('/gas-stations', routes_1.gasStationRoutes);
app.use('/managers', routes_1.managerRoutes);
app.use('/station-managers', routes_1.stationManagerRoutes);
app.use('/fuel-prices', routes_1.fuelPriceRoutes);
app.use('/rents', routes_1.rentRoutes);
app.use('/transactions', routes_1.transactionRoutes);
app.use('/reports', routes_1.reportRoutes);
app.use('/fine-configurations', routes_1.fineConfigurationRoutes);
app.use('/tasks', routes_1.taskRoutes);
app.get('/', (req, res) => {
    res.send('Hello, World!');
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
