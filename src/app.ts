import express from 'express';
import { provinceRoutes, districtRoutes, administrativePostRoutes, gasStationRoutes, managerRoutes, stationManagerRoutes, fuelPriceRoutes, rentRoutes, paymentRoutes, fineRoutes, reportRoutes, fineConfigurationRoutes, taskRoutes } from './routes';
import uploadConfig from './config/multer';

const app = express();
const port = 3000;

app.use(express.json());
app.use('/files', express.static(uploadConfig.directory));

app.use('/provinces', provinceRoutes);
app.use('/districts', districtRoutes);
app.use('/administrative-posts', administrativePostRoutes);
app.use('/gas-stations', gasStationRoutes);
app.use('/managers', managerRoutes);
app.use('/station-managers', stationManagerRoutes);
app.use('/fuel-prices', fuelPriceRoutes);
app.use('/rents', rentRoutes);
app.use('/payments', paymentRoutes);
app.use('/fines', fineRoutes);
app.use('/reports', reportRoutes);
app.use('/fine-configurations', fineConfigurationRoutes);
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
