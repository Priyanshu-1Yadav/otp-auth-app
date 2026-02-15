import React, { useEffect, useRef, useState } from "react"
import {Button} from "react-native"
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from "react-native"
import { validateOtp, generateOtp } from "../services/otpManager"
import { logEvent } from "../services/analytics"

export default function OtpScreen({ route, navigation }: any) {
  const { email } = route.params

  const [otp, setOtp] = useState("")
  const [countdown, setCountdown] = useState(60)

  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const startCountdown = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    setCountdown(60)

    intervalRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  useEffect(() => {
    startCountdown()

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const handleVerify = async () => {
    const result = validateOtp(email, otp)

    if (!result.success) {
      await logEvent("OTP Validation Failed")
      alert(result.message)
      return
    }

    await logEvent("OTP Validation Success")
    navigation.replace("Session")
  }

  const handleResend = async () => {
    const newOtp = generateOtp(email)
    console.log("New OTP:", newOtp)

    await logEvent("OTP Regenerated")

    startCountdown()
    setOtp("")

    alert("New OTP Generated. Check console.")
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>
      <Text>Expires in: {countdown}s</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={6}
        value={otp}
        onChangeText={setOtp}
      />

      <Button title="Verify OTP" onPress={handleVerify} />
      <Button title="Resend OTP" onPress={handleResend} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 22, marginBottom: 10 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 15,
    borderRadius: 5,
  },
})