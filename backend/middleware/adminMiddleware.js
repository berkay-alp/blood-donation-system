const adminMiddleware = (req, res, next) => {

  // Kullanici admin mi kontrolu
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Bu islemi sadece yetkililer yapabilir",
    });
  }

  next();
};

module.exports = adminMiddleware;