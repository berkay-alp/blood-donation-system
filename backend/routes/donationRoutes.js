const express =
  require("express");

const router =
  express.Router();

const {
  createDonation,
  getDonations,
  updateDonation,
  deleteDonation,
} = require(
  "../controllers/donationController"
);

const authMiddleware =
  require("../middleware/authMiddleware");

const adminMiddleware =
  require("../middleware/adminMiddleware");

// Tum bagislari getir
router.get(
  "/",
  authMiddleware,
  getDonations
);

// Bagis ekle
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createDonation
);

// Bagis guncelle
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateDonation
);

// Bagis sil
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteDonation
);

module.exports = router;