const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
  try {
    // Authorization header kontrolu
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Token bulunamadi",
      });
    }

    // Bearer token ayiklama
    const token = authHeader.split(" ")[1];

    // Token dogrulama
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Kullaniciyi bulma
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "Kullanici bulunamadi",
      });
    }

    // Kullaniciyi request icine ekleme
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Gecersiz token",
    });
  }
};

module.exports = authMiddleware;