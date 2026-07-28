import { authService } from '@/services/firebase/authService';
import { firestoreService } from '@/services/firebase/firestoreService';
import type { IUserRepository } from '@/services/user/user.interface';
import type { UpdateProfilePayload } from '@/types/user.types';

class UserRepository implements IUserRepository {
  async updateProfile(_userId: string, _payload: UpdateProfilePayload): Promise<void> {
    // TODO: Replace this mock delay with firestoreService.updateDocument(...)
    // for the user's profile document once Firestore is connected.
    void firestoreService;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  async changePassword(
    _userId: string,
    _currentPassword: string,
    _newPassword: string,
  ): Promise<void> {
    // TODO: Replace this mock delay with authService.changePassword(...)
    // once Firebase Authentication is connected.
    void authService;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}

export const userRepository = new UserRepository();
