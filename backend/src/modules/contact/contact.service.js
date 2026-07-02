const Contact = require("./contact.model");

const createContact = async (data) => {

  const contact = await Contact.create(data);

  return contact;

};

module.exports = {
  createContact,
};