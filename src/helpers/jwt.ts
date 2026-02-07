import jwt from "jsonwebtoken";
import { ENV } from "../config/env";

interface JwtPayload {
  id: string;
  role: string;
}

export const generateToken = (payload: JwtPayload) => {
    return jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: "1d"});
};

export const verifyToken = (token: string) : JwtPayload => {
    return jwt.verify(token, ENV.JWT_SECRET) as JwtPayload;
};
