import express from 'express';
import { provinceRoutes, districtRoutes, administrativePostRoutes, gasStationRoutes, managerRoutes, stationManagerRoutes, fuelPriceRoutes, rentRoutes, transactionRoutes, reportRoutes, fineConfigurationRoutes, taskRoutes, authRoutes } from './routes';
import uploadConfig from './config/multer';
import { authenticate } from './middleware/auth.middleware';

const app = express();
const port = 3000;

app.use(express.json());
app.use('/files', express.static(uploadConfig.directory));

app.use('/auth', authRoutes);

app.use(authenticate);

app.use('/provinces', provinceRoutes);
app.use('/districts', districtRoutes);
app.use('/administrative-posts', administrativePostRoutes);
app.use('/gas-stations', gasStationRoutes);
app.use('/managers', managerRoutes);
app.use('/station-managers', stationManagerRoutes);
app.use('/fuel-prices', fuelPriceRoutes);
app.use('/rents', rentRoutes);
app.use('/transactions', transactionRoutes);
app.use('/reports', reportRoutes);
app.use('/fine-configurations', fineConfigurationRoutes);
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
