export const AppView = {
  LOGIN: 'LOGIN',
  FORGOT_PASSWORD: 'FORGOT_PASSWORD',
  RECOVERY_SENT: 'RECOVERY_SENT',
} as const;

export type AppView = typeof AppView[keyof typeof AppView];

export interface RecoveryDetails {
  email: string;
  aiMessage: string;
}
