const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const register = async (req, res) => {
  try {
    const {
  name,
  email,
  password,
  hospital,
} = req.body;

    // Bos alan kontrolu
    if (!name || !email || !password) {
      return res.status(400).json({
        message:
      "Lutfen tum alanlari doldurun",
      });
    }

    // Email daha once kullanildi mi
    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Bu email zaten kullaniliyor",
      });
    }

    // Sifreyi sifreleme
    const hashedPassword = await bcrypt.hash(password, 10);

    // Kullanici olusturma
const user = await User.create({
  name,
  email,
  password: hashedPassword,

  role: "user",

  hospital: null,
});

    res.status(201).json({
      message: "Kullanici basariyla olusturuldu",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Kullanici var mi
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({
        message: "Kullanici bulunamadi",
      });
    }

    // Sifre dogru mu
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Sifre hatali",
      });
    }

const token = jwt.sign(
  {
    id: user.id,

    role: user.role,

    hospital:
      user.hospital,

    city:
      user.city,
  },

  process.env.JWT_SECRET,

  {
    expiresIn: "1d",
  }
);

res.json({
  message: "Giris basarili",

  token,

user: {
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  hospital: user.hospital,
  city: user.city,
}
});
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  register,
  login,
};