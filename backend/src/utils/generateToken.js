import jwt from "jsonwebtoken";

const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "efwejgrihdlndfkjehnvduwdqwrughkjnvdjb", {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
  });

export default generateToken;
