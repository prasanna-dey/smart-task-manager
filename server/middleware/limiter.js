import rateLimit from "express-rate-limit";

export const aiLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  // status toggles don't call the AI, so they are not counted
  skip: (req) =>
    req.method === "PUT" &&
    req.body?.title === undefined &&
    req.body?.description === undefined,
  message: {
    message: "AI limit reached for now (30 requests per hour). Please try again later.",
  },
});