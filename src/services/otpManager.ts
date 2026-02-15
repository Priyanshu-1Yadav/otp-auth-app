import { OtpRecord } from "../types/auth"

const otpStore = new Map<string, OtpRecord>()

export const generateOtp = (email: string): string => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString()

  otpStore.set(email, {
    otp,
    expiresAt: Date.now() + 60000,
    attemptsLeft: 3,
  })

  return otp
}

export const validateOtp = (
  email: string,
  enteredOtp: string
): { success: boolean; message?: string } => {
  const record = otpStore.get(email)

  if (!record) {
    return { success: false, message: "No OTP found. Please resend." }
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(email)
    return { success: false, message: "OTP expired. Please resend." }
  }

  if (record.attemptsLeft <= 0) {
    otpStore.delete(email)
    return { success: false, message: "Maximum attempts exceeded." }
  }

  if (record.otp !== enteredOtp) {
    record.attemptsLeft -= 1

    if (record.attemptsLeft <= 0) {
      otpStore.delete(email)
      return { success: false, message: "Maximum attempts exceeded." }
    }

    return {
      success: false,
      message: `Incorrect OTP. Attempts left: ${record.attemptsLeft}`,
    }
  }

  otpStore.delete(email)
  return { success: true }
}