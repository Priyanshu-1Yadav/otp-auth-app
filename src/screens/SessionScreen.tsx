import React from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native"
import { useSessionTimer } from "../hooks/useSessionTimer"
import { logEvent } from "../services/analytics"

export default function SessionScreen({ navigation }: any) {
  const { duration, startTime } = useSessionTimer()

  const minutes = Math.floor(duration / 60)
  const seconds = duration % 60

  const handleLogout = async () => {
    await logEvent("Logout")
    navigation.replace("Login")
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Session Active 🚀</Text>

        <Text style={styles.startTime}>
          Started At: {new Date(startTime).toLocaleTimeString()}
        </Text>

        <Text style={styles.timer}>
          {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleLogout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 10,
  },
  startTime: {
    fontSize: 14,
    color: "#666",
  },
  timer: {
    fontSize: 36,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#3b82f6",
  },
  button: {
    backgroundColor: "#ef4444",
    padding: 14,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
})