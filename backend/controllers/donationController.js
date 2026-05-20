const Donation = require("../models/Donation");
const User = require("../models/User");

// Bagis ekleme
const createDonation = async (req, res) => {

  try {

    const {
      bloodType,
      note,
      userEmail,
    } = req.body;

    // Kontrol
    if (!bloodType || !userEmail) {

      return res.status(400).json({
        message:
          "Tum alanlari doldurun",
      });

    }

    // Kullaniciyi bul
    const targetUser =
      await User.findOne({
        where: {
          email: userEmail,
        },
      });

    // Kullanici yoksa
    if (!targetUser) {

      return res.status(404).json({
        message:
          "Bu email ile kayitli kullanici yok",
      });

    }

    // Bagis olustur
const donation =
  await Donation.create({

    bloodType,

    note,

    hospital:
      req.user.hospital,

    city:
      req.user.city,

    userId:
      targetUser.id,

    createdBy:
      req.user.id,

        // Hastane otomatik
        where: {
  createdBy:
    req.user.id,
},

        // Sehir otomatik
        city:
          req.user.city,

        // Bagis yapilan kullanici
        userId:
          targetUser.id,

      });

    res.status(201).json({

      message:
        "Bagis kaydi olusturuldu",

      donation,

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
console.log(req.user);
};

module.exports = {
  createDonation,
};

// Tum bagislari getir
const getDonations = async (req, res) => {

  try {

    let donations;

    // Admin ise
    if (
      req.user.role === "admin"
    ) {

donations =
  await Donation.findAll({

    where: {
      createdBy:
        req.user.id,
    },

    include: [
      {
        model: User,

        attributes: [
          "name",
          "email",
        ],
      },
    ],

        });

    }

    // User ise
    else {

      donations =
        await Donation.findAll({

          where: {
            userId:
              req.user.id,
          },

          order: [
            ["createdAt", "DESC"],
          ],

        });

    }

    res.status(200).json(
      donations
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// Bagis guncelleme
const updateDonation = async (req, res) => {
  try {
    const donation = await Donation.findOne({
where: {
  id: req.params.id,

  createdBy:
    req.user.id,
},
    });

    if (!donation) {
      return res.status(404).json({
        message: "Bagis kaydi bulunamadi",
      });
    }

    await donation.update(req.body);

    res.status(200).json({
      message: "Bagis guncellendi",
      donation,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Bagis silme
const deleteDonation = async (
  req,
  res
) => {

  try {

    const donation =
      await Donation.findOne({

        where: {
          id: req.params.id,

          createdBy:
            req.user.id,
        },

      });

    if (!donation) {

      return res.status(404).json({
        message:
          "Bagis bulunamadi",
      });

    }

    await donation.destroy();

    res.status(200).json({
      message:
        "Bagis silindi",
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};
module.exports = {
  createDonation,
  getDonations,
  updateDonation,
  deleteDonation,
};