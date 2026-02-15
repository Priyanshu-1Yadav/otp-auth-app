import AsyncStorage from "@react-native-async-storage/async-storage"

export const logEvent = async (event: string) => {
  try {
    const existing = await AsyncStorage.getItem("event_logs")
    const logs = existing ? JSON.parse(existing) : []

    logs.push({
      event,
      timestamp: new Date().toISOString(),
    })

    await AsyncStorage.setItem("event_logs", JSON.stringify(logs))
  } catch (error) {
    console.log("Logging error:", error)
  }
}