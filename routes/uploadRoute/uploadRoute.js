const express = require("express");
const router = express.Router();
const upload = require("../../middlewares/uploadMiddleware/uploadMiddleware");
const Bill = require("../../models/billModel/billModel");

router.post("/upload-bill", upload.single("bill"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const {
      consumerNumber, customerName, address, consumerType,
      billMonth, billDate, dueDate, unitsBilled, energyCharges,
      fixedDemandCharges, govtDuty, meterRent, adjustments,
      grossAmount, rebate, netAmount, loadKVA, securityDeposit,
    } = req.body;

    const newBill = new Bill({
      consumerNumber, customerName,
      address: address || "",
      consumerType: consumerType || "Domestic",
      billMonth, 
      billDate: new Date(billDate),
      dueDate: new Date(dueDate),
      unitsBilled:        parseFloat(unitsBilled) || 0,
      energyCharges:      parseFloat(energyCharges) || 0,
      fixedDemandCharges: parseFloat(fixedDemandCharges) || 0,
      govtDuty:           parseFloat(govtDuty) || 0,
      meterRent:          parseFloat(meterRent) || 0,
      adjustments:        parseFloat(adjustments) || 0,
      grossAmount:        parseFloat(grossAmount) || 0,
      rebate:             parseFloat(rebate) || 0,
      netAmount:          parseFloat(netAmount) || 0,
      loadKVA:            parseFloat(loadKVA) || 0,
      securityDeposit:    parseFloat(securityDeposit) || 0,
      filePath: req.file.path,
    });

    const savedBill = await newBill.save();

    res.status(200).json({
      success: true,
      message: "Bill saved successfully",
      billId: savedBill._id,
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;