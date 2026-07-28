import type { UpdateProfilePayload } from '@/types/user.types';

export interface IUserRepository {
  updateProfile(userId: string, payload: UpdateProfilePayload): Promise<void>;
  changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<void>;
}
