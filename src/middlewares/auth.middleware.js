import JWT from "jsonwebtoken";

const tokenVerification = (req, res, next) => {
  const authHeader = req.headers.authorization?.split(" ")[1];

  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decode = JWT.verify(authHeader, process.env.ACCESS_JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token", error: error.message });
  }
};
export default tokenVerification;
