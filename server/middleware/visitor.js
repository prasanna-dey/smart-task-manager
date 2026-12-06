export function requireVisitor(req, res, next) {
  const id = req.header("x-visitor-id");
  if (!id || !/^[a-zA-Z0-9-]{16,64}$/.test(id)) {
    return res.status(400).json({ message: "Missing or invalid visitor id" });
  }
  req.visitorId = id;
  next();
}