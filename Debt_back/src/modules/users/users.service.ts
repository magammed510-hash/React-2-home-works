import { query, queryOne } from '../../config/db';
import { AppError } from '../../utils/AppError';

export interface PublicUser {
  id: string;
  business_name: string;
  username: string;
  email: string;
  created_at: string;
}

export async function list(): Promise<PublicUser[]> {
  return query<PublicUser>(
    `SELECT id, business_name, username, email, created_at FROM users ORDER BY username ASC`
  );
}

export async function getById(id: string): Promise<PublicUser> {
  const user = await queryOne<PublicUser>(
    `SELECT id, business_name, username, email, created_at FROM users WHERE id = $1`,
    [id]
  );
  if (!user) throw new AppError('User not found', 404);
  return user;
}

export async function updateProfile(
  id: string,
  data: { business_name?: string }
): Promise<PublicUser> {
  const user = await queryOne<PublicUser>(
    `UPDATE users SET business_name = COALESCE($2, business_name), updated_at = now()
     WHERE id = $1 RETURNING id, business_name, username, email, created_at`,
    [id, data.business_name ?? null]
  );
  if (!user) throw new AppError('User not found', 404);
  return user;
}
