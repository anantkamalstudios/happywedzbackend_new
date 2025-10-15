const models = require("../models");
const { CardPurchase, UserCard } = models;
const { Op } = require("sequelize");

exports.createPurchase = async (req, res) => {
  try {
    const { userId, userCardId, amount, paymentMethod } = req.body;

    if (!userId || !userCardId) {
      return res.status(400).json({
        success: false,
        message: "User ID and user card ID are required",
      });
    }

    const userCard = await UserCard.findByPk(userCardId);
    if (!userCard) {
      return res.status(404).json({
        success: false,
        message: "User card not found",
      });
    }

    const existingPurchase = await CardPurchase.findOne({
      where: {
        userCardId,
        paymentStatus: "completed",
      },
    });

    if (existingPurchase) {
      return res.status(400).json({
        success: false,
        message: "This card has already been purchased",
      });
    }

    const purchase = await CardPurchase.create({
      userId,
      userCardId,
      amount: amount || 299.0,
      paymentMethod,
      paymentStatus: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Purchase initiated successfully",
      data: purchase,
    });
  } catch (error) {
    console.error("Create purchase error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to create purchase",
    });
  }
};

exports.updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentStatus, transactionId, paymentGatewayResponse } = req.body;

    const purchase = await CardPurchase.findByPk(id);

    if (!purchase) {
      return res.status(404).json({
        success: false,
        message: "Purchase not found",
      });
    }

    const updateData = {};
    if (paymentStatus) updateData.paymentStatus = paymentStatus;
    if (transactionId) updateData.transactionId = transactionId;
    if (paymentGatewayResponse)
      updateData.paymentGatewayResponse = paymentGatewayResponse;

    await purchase.update(updateData);

    res.status(200).json({
      success: true,
      message: "Payment status updated successfully",
      data: purchase,
    });
  } catch (error) {
    console.error("Update payment status error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update payment status",
    });
  }
};

exports.getUserPurchases = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const purchases = await CardPurchase.findAll({
      where: { userId },
      include: [
        {
          model: UserCard,
          as: "userCard",
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      success: true,
      data: purchases,
    });
  } catch (error) {
    console.error("Get user purchases error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch purchases",
    });
  }
};

exports.getPurchaseById = async (req, res) => {
  try {
    const { id } = req.params;

    const purchase = await CardPurchase.findByPk(id, {
      include: [
        {
          model: UserCard,
          as: "userCard",
        },
      ],
    });

    if (!purchase) {
      return res.status(404).json({
        success: false,
        message: "Purchase not found",
      });
    }

    res.status(200).json({
      success: true,
      data: purchase,
    });
  } catch (error) {
    console.error("Get purchase error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch purchase",
    });
  }
};

exports.checkPurchaseStatus = async (req, res) => {
  try {
    const { userCardId } = req.params;

    const purchase = await CardPurchase.findOne({
      where: {
        userCardId,
        paymentStatus: "completed",
      },
    });

    res.status(200).json({
      success: true,
      data: {
        isPurchased: !!purchase,
        purchase: purchase || null,
      },
    });
  } catch (error) {
    console.error("Check purchase status error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to check purchase status",
    });
  }
};
