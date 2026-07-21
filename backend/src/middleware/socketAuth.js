import jwt from "jsonwebtoken";

export function socketAuth(socket, next) {

    console.log("Socket auth middleware hit");


  const token = socket.handshake.auth.token;

  if (!token) {
    return next(new Error("Authentication required"));
  }

  try {
const payload = jwt.verify(token, process.env.JWT_SECRET);

console.log(payload); 

socket.userId = payload.sub;

    next();
  } catch {
    next(new Error("Invalid token"));
  }
}