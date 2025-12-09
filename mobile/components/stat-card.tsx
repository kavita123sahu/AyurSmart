import { View, Text, StyleSheet } from "react-native"
import { Card } from "./card"

export function StatCard({ label, value, trend, color }) {
  return (
    <Card style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.value}>{value}</Text>
        <Text style={[styles.trend, { color }]}>{trend}</Text>
      </View>
    </Card>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  header: {
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  content: {
    gap: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
  },
  trend: {
    fontSize: 12,
    fontWeight: "600",
  },
})
