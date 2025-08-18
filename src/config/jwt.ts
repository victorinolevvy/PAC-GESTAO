import type { SignOptions } from 'jsonwebtoken';

export const jwtConfig: { secret: string; expiresIn: SignOptions['expiresIn'] } = {
  secret: process.env.JWT_SECRET as string,     // garante que é string
  expiresIn: '1d',                              // ou 3600
};
