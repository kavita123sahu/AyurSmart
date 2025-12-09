"use client"

import { useState } from "react"
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from "react-native"
import { Card } from "@/components/card"

const colors = {
  primary: "#6B46C1",
  accent: "#10B981",
  background: "#FAFAFA",
  card: "#FFFFFF",
  foreground: "#1F2937",
  muted: "#D1D5DB",
  border: "#E5E7EB",
}

export default function HealthScreen() {
  const [selectedTab, setSelectedTab] = useState("track")
  const [vitalData, setVitalData] = useState({
    heartRate: "",
    bloodPressure: "",
    weight: "",
    temperature: "",
  })

  const handleSubmit = async () => {
    if (!vitalData.heartRate && !vitalData.weight) {
      Alert.alert("Error", "Please enter at least one vital")
      return
    }

    try {
      const response = await fetch("https://your-api.com/api/health/vitals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vitalData),
      })

      if (!response.ok) throw new Error("Failed to save vitals")

      Alert.alert("Success", "Vitals saved successfully!")
      setVitalData({ heartRate: "", bloodPressure: "", weight: "", temperature: "" })
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to save vitals"
      Alert.alert("Error", message)
      console.error("[v0] Health vitals error:", message)
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <Text style={styles.title}>Health Tracking</Text>
      <Text style={styles.subtitle}>Monitor your vital signs and health metrics</Text>

      {/* Log Vitals */}
      <Card>
        <Text style={styles.cardTitle}>Log Your Vitals</Text>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Heart Rate (bpm)</Text>
          <TextInput
            style={styles.input}
            placeholder="72"
            keyboardType="number-pad"
            value={vitalData.heartRate}
            onChangeText={(text) => setVitalData((prev) => ({ ...prev, heartRate: text }))}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Blood Pressure</Text>
          <TextInput
            style={styles.input}
            placeholder="120/80"
            value={vitalData.bloodPressure}
            onChangeText={(text) => setVitalData((prev) => ({ ...prev, bloodPressure: text }))}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput
            style={styles.input}
            placeholder="70"
            keyboardType="decimal-pad"
            value={vitalData.weight}
            onChangeText={(text) => setVitalData((prev) => ({ ...prev, weight: text }))}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Temperature (°C)</Text>
          <TextInput
            style={styles.input}
            placeholder="37"
            keyboardType="decimal-pad"
            value={vitalData.temperature}
            onChangeText={(text) => setVitalData((prev) => ({ ...prev, temperature: text }))}
          />
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Save Vitals</Text>
        </TouchableOpacity>
      </Card>

      {/* Health Tips */}
      <Text style={styles.sectionTitle}>Health Tips</Text>
      <Card>
        <View style={styles.tipItem}>
          <Text style={styles.tipIcon}>💧</Text>
          <Text style={styles.tipText}>Drink 8 glasses of water daily for optimal hydration</Text>
        </View>
        <View style={styles.tipDivider} />
        <View style={styles.tipItem}>
          <Text style={styles.tipIcon}>😴</Text>
          <Text style={styles.tipText}>Get 7-9 hours of sleep each night</Text>
        </View>
        <View style={styles.tipDivider} />
        <View style={styles.tipItem}>
          <Text style={styles.tipIcon}>🚶</Text>
          <Text style={styles.tipText}>Walk 10,000 steps daily for better health</Text>
        </View>
      </Card>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.foreground,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: colors.muted,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.foreground,
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.foreground,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    color: colors.foreground,
    backgroundColor: colors.card,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    marginTop: 8,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.foreground,
    marginBottom: 12,
    marginTop: 20,
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 12,
    gap: 12,
  },
  tipIcon: {
    fontSize: 24,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: colors.foreground,
    lineHeight: 20,
  },
  tipDivider: {
    height: 1,
    backgroundColor: colors.border,
  },
})
