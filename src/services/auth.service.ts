import { PrismaClient, Manager } from '../generated/prisma';
import bcrypt from 'bcryptjs';
import jwt, { type Secret, type SignOptions } from 'jsonwebtoken';
import { jwtConfig } from '../config/jwt';

const prisma = new PrismaClient();

export const registerManager = async (
  data: Omit<Manager, 'id' | 'createdAt' | 'updatedAt' | 'stationManagers'>
): Promise<Manager> => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  const manager = await prisma.manager.create({
    data: {
      ...data,
      password: hashedPassword,
    },
  });
  return manager;
};

export const loginManager = async (
  credentials: { username: string; password: string }
): Promise<{ token: string; manager: Omit<Manager, 'password'> } | null> => {
  const manager = await prisma.manager.findFirst({
    where: {
      OR: [
        { email: credentials.username },
        { username: credentials.username },
      ],
    },
  });

  if (!manager || !(await bcrypt.compare(credentials.password, manager.password))) {
    return null;
  }

  const { password, ...managerWithoutPassword } = manager;

  // --- Garantir tipos corretos do segredo e do expiresIn ---
  const SECRET: Secret = jwtConfig.secret as unknown as Secret;
  if (!SECRET) throw new Error('JWT_SECRET não definido.');

  const options: SignOptions = {
    // força o tipo para o que o jsonwebtoken@9 espera
    expiresIn: jwtConfig.expiresIn as SignOptions['expiresIn'],
  };

  const token = jwt.sign({ id: manager.id, role: manager.role }, SECRET, options);

  return { token, manager: managerWithoutPassword };
};
