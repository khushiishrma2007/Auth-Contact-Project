const contactService = require("./contact.service");
const sendEmail = require("../../utils/sendEmail");

console.log(sendEmail);

const createContact = async (req, res) => {

   console.log("========== CONTACT API HIT ==========");
   console.log(req.body);

  try {

    const contact = await contactService.createContact(req.body);
     
     console.log("✅ Saved to MongoDB");

    await sendEmail(
      req.body.email,
      "Thank You for Contacting Us",
      `Hi ${req.body.name},

Thank you for contacting us.

We have received your message and will get back to you shortly.

Regards,
Support Team`
    );
    console.log("✅ Saved to MongoDB");

    res.status(201).json({
      success: true,
      message: "Contact submitted successfully. Acknowledgement email sent.",
      contact,
    });

  } catch (error) {
    
    console.log("❌ ERROR:");
    console.log(error);

    res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  createContact,
};