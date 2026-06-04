import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_key";

// Generate token
export function signToken(payload: any) {
  return jwt.sign(payload, JWT_SECRET as string, {
    expiresIn: "7d",
  } as jwt.SignOptions);
}

// Verify token
export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET as string);
  } catch (err) {
    return null;
  }
}