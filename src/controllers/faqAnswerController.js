const { FAQAnswer } = require("../models");

exports.saveAnswers = async (req, res) => {
  try {
    const { vendorId, vendorTypeId, answers } = req.body;

    if (!vendorId || !answers) {
      return res
        .status(400)
        .json({ error: "vendorId and answers are required" });
    }

    // Delete old answers
    await FAQAnswer.destroy({
      where: {
        vendor_id: vendorId,
        vendor_type_id: vendorTypeId || null,
      },
    });

    // Bulk insert new answers
    const created = await FAQAnswer.bulkCreate(
      answers.map((ans) => ({
        vendor_id: vendorId,
        vendor_type_id: vendorTypeId || null,
        faq_question_id: ans.faqQuestionId,
        answer: ans.answer,
      }))
    );

    res.json({ message: "Answers saved successfully", data: created });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getAnswersByVendor = async (req, res) => {
  try {
    const { vendorId } = req.params;

    const answers = await FAQAnswer.findAll({
      where: { vendor_id: vendorId },
    });

    res.json(answers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};