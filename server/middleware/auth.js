import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  const token = req.header("x-auth-token") || req.header("authorization");
  if (!token) return res.status(401).json({ msg: "No token, authorization denied" });

  try {
    const pure = token.startsWith("Bearer ") ? token.slice(7).trim() : token;
    const decoded = jwt.verify(pure, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};

export default auth;
