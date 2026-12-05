import PredictService from '../services/PredictService.js';
import { predictValidator } from '../validators/predict/index.js';
class PredictController {
  constructor() {}
  async createPredict(req, res, next) {
    try {
      const input = Array.isArray(req.body) ? req.body : [req.body];
      predictValidator.validateCreatePredict(input);

      await PredictService.createPredicts(input);

      res.status(200).json({
        status: 'success',
        message: 'Prediksi berhasil',
      });
    } catch (error) {
      console.log(error)
      next(error);
    }
  }
}
export default new PredictController();
