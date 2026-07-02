const contactService = require("./contact.service");
const sendEmail = require("../../utils/sendEmail");

const createContact = async (req, res) => {
  try {

    const contact = await contactService.createContact(req.body);

    await sendEmail(
      req.body.email,
      "Thank You for Contacting Us",
      `Hi ${req.body.name},

Thank you for contacting us.

We have received your message and will get back to you shortly.

Regards,
Support Team`
    );

    res.status(201).json({
      success: true,
      message: "Contact submitted successfully. Acknowledgement email sent.",
      contact,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  createContact,
};