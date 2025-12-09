"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Alert } from "react-native"
import { Card } from "@/components/card"
import { StatCard } from "@/components/stat-card"
import { QuickActionButton } from "@/components/quick-action-button"

const colors = {
  primary: "#6B46C1",
  secondary: "#A78BFA",
  accent: "#10B981",
  background: "#FAFAFA",
  card: "#FFFFFF",
  foreground: "#1F2937",
  muted: "#D1D5DB",
}

export default function DashboardScreen() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [stats, setStats] = useState({
    heartRate: 72,
    steps: 8243,
    sleepQuality: 7.5,
  })

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("https://your-api.com/api/dashboard/data")
      if (!response.ok) throw new Error("Failed to load data")

      const data = await response.json()
      setStats(data.stats || stats)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load dashboard"
      setError(message)
      Alert.alert("Error", message)
      console.error("[v0] Dashboard error:", message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading your dashboard...</Text>
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Greeting */}
      <View style={styles.greetingSection}>
        <Text style={styles.greetingTitle}>Welcome Back!</Text>
        <Text style={styles.greetingSubtitle}>Continue your wellness journey</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsSection}>
        <StatCard label="Heart Rate" value={`${stats.heartRate} bpm`} trend="↓ 5%" color={colors.accent} />
        <StatCard label="Steps Today" value={stats.steps.toLocaleString()} trend="↑ 12%" color={colors.accent} />
        <StatCard label="Sleep Quality" value={`${stats.sleepQuality}h`} trend="↑ 8%" color={colors.accent} />
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionsGrid}>
        <QuickActionButton icon="🍽️" label="Log Meal" />
        <QuickActionButton icon="💪" label="Log Workout" />
        <QuickActionButton icon="👨‍⚕️" label="Book Doctor" />
        <QuickActionButton icon="🔍" label="AI Assistant" />
      </View>

      {/* Recent Activity */}
      <Text style={styles.sectionTitle}>Recent Activity</Text>
      <Card>
        <View style={styles.activityItem}>
          <Text style={styles.activityIcon}>🍽️</Text>
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Logged breakfast</Text>
            <Text style={styles.activityTime}>2 hours ago</Text>
          </View>
        </View>
        <View style={styles.activityDivider} />
        <View style={styles.activityItem}>
          <Text style={styles.activityIcon}>💪</Text>
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Completed 5km run</Text>
            <Text style={styles.activityTime}>4 hours ago</Text>
          </View>
        </View>
        <View style={styles.activityDivider} />
        <View style={styles.activityItem}>
          <Text style={styles.activityIcon}>😴</Text>
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Sleep recorded: 7.5 hours</Text>
            <Text style={styles.activityTime}>1 day ago</Text>
          </View>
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
  },
  centerContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: colors.muted,
    fontWeight: "500",
  },
  errorContainer: {
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#EF4444",
  },
  errorText: {
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "500",
  },
  greetingSection: {
    marginBottom: 24,
  },
  greetingTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.foreground,
    marginBottom: 4,
  },
  greetingSubtitle: {
    fontSize: 14,
    color: colors.muted,
  },
  statsSection: {
    gap: 12,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.foreground,
    marginBottom: 12,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  activityIcon: {
    fontSize: 24,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.foreground,
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: colors.muted,
  },
  activityDivider: {
    height: 1,
    backgroundColor: "#E5E7EB",
  },
})
