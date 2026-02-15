export interface OtpRecord {
  otp: string
  expiresAt: number
  attemptsLeft: number
}