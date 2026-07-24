import { analyzeWebsite } from "../services/anlyzerservice.js";

export const analyzePage = async (req, res,next) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: "URL is required",
      });
    }

    const report = await analyzeWebsite(url);

    res.status(200).json({
      success: true,
      data: report,
    });
  } catch (error) {
  next(error);
}
};