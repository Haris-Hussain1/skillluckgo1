import jwt, { JwtPayload } from "jsonwebtoken";

export type TokenPayload = {
  id: number;
  name: string;
  email: string;
} & JwtPayload;

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_key";

export function signToken(payload: Omit<TokenPayload, keyof JwtPayload>) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (typeof decoded === "string") return null;
    return decoded as TokenPayload;
  } catch {
    return null;
  }
}