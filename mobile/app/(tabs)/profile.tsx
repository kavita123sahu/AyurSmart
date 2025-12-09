"use client"

import React from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native"
import { Card } from "@/components/card"

const colors = {
  primary: "#6B46C1",
  accent: "#10B981",
  background: "#FAFAFA",
  card: "#FFFFFF",
  foreground: "#1F2937",
  muted: "#D1D5DB",
}

export default function ProfileScreen() {
  const [user] = React.useState({
    name: "John Doe",
    email: "john@example.com",
    plan: "Pro",
    joinedDate: "2024-12-01",
  })

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", onPress: () => Alert.alert("Logged out"), style: "destructive" },
    ])
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Profile Header */}
      <Card>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user.name}</Text>
            <Text style={styles.profileEmail}>{user.email}</Text>
            <View style={styles.planBadge}>
              <Text style={styles.planText}>{user.plan} Member</Text>
            </View>
          </View>
        </View>
      </Card>

      {/* Settings */}
      <Text style={styles.sectionTitle}>Settings</Text>
      <Card>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>Edit Profile</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>Health Goals</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>Notifications</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>Privacy & Security</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
      </Card>

      {/* Subscription */}
      <Text style={styles.sectionTitle}>Subscription</Text>
      <Card>
        <TouchableOpacity style={styles.settingItem}>
          <View>
            <Text style={styles.settingLabel}>Billing</Text>
            <Text style={styles.settingDescription}>Manage your subscription</Text>
          </View>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
      </Card>

      {/* Support */}
      <Text style={styles.sectionTitle}>Support</Text>
      <Card>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>Help & Support</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>About</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
      </Card>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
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
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.foreground,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: colors.muted,
    marginBottom: 8,
  },
  planBadge: {
    backgroundColor: colors.accent,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  planText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.foreground,
    marginBottom: 12,
    marginTop: 20,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.foreground,
  },
  settingDescription: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  settingArrow: {
    fontSize: 18,
    color: colors.muted,
  },
  logoutButton: {
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
    paddingVertical: 12,
    marginTop: 20,
    alignItems: "center",
  },
  logoutButtonText: {
    color: "#DC2626",
    fontSize: 16,
    fontWeight: "700",
  },
})
