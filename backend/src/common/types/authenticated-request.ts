import { Request } from 'express';
import { UserRole, UserStatus } from '@prisma/client';

/**
 * Usuário autenticado como devolvido por UsersService.findOne (sem
 * passwordHash) e colocado em req.user pela JwtStrategy.
 */
export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  cpf: string | null;
  phone: string | null;
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

/** Request com o corpo cru preservado para validação de webhooks. */
export interface WebhookRequest extends Request {
  rawBody?: Buffer;
}

export interface AuthenticatedRequest extends WebhookRequest {
  user: AuthenticatedUser;
}
