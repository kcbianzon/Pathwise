export interface UserAchievement {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  iconColor: string;
  backgroundColor: string;
}

export interface UserCertification {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string;
}

export interface UserProfileStats {
  projects: number;
  connections: number;
  certificates: number;
  awards: number;
}

export interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
  degree: string;
  school: string;
  bio: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
