"use client"

import { useState } from "react"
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

const mealPlans = [
  { id: 1, name: "Weight Loss", calories: 1800, description: "Calorie-controlled" },
  { id: 2, name: "Muscle Gain", calories: 2500, description: "High-protein" },
  { id: 3, name: "Balanced", calories: 2000, description: "Balanced nutrition" },
]

export default function MealsScreen() {
  const [selectedPlan, setSelectedPlan] = useState(null)

  const handleSelectPlan = (planId) => {
    setSelectedPlan(planId)
    Alert.alert("Success", `Meal plan selected!`)
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Meal Planning</Text>
      <Text style={styles.subtitle}>Choose the perfect nutrition plan for you</Text>

      {/* Meal Plans */}
      <View style={styles.plansContainer}>
        {mealPlans.map((plan) => (
          <TouchableOpacity
            key={plan.id}
            style={[styles.planCard, selectedPlan === plan.id && styles.planCardSelected]}
            onPress={() => handleSelectPlan(plan.id)}
          >
            <Text style={styles.planName}>{plan.name}</Text>
            <Text style={styles.planDescription}>{plan.description}</Text>
            <Text style={styles.planCalories}>{plan.calories} cal/day</Text>
            <TouchableOpacity style={[styles.selectButton, selectedPlan === plan.id && styles.selectButtonActive]}>
              <Text style={[styles.selectButtonText, selectedPlan === plan.id && styles.selectButtonTextActive]}>
                {selectedPlan === plan.id ? "Selected" : "Select"}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Logging */}
      <Text style={styles.sectionTitle}>Log Meal</Text>
      <Card>
        <TouchableOpacity style={styles.logButton}>
          <Text style={styles.logButtonText}>Breakfast</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logButton}>
          <Text style={styles.logButtonText}>Lunch</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logButton}>
          <Text style={styles.logButtonText}>Dinner</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logButton}>
          <Text style={styles.logButtonText}>Snack</Text>
        </TouchableOpacity>
      </Card>

      {/* Nutrition Info */}
      <Text style={styles.sectionTitle}>Nutrition Tips</Text>
      <Card>
        <Text style={styles.tipTitle}>Balanced Diet Guide</Text>
        <Text style={styles.tipText}>
          Protein: 25-30%{"\n"}Fat: 20-35%{"\n"}Carbs: 45-65%
        </Text>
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
  plansContainer: {
    gap: 12,
    marginBottom: 24,
  },
  planCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 16,
  },
  planCardSelected: {
    borderColor: colors.primary,
  },
  planName: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.foreground,
    marginBottom: 4,
  },
  planDescription: {
    fontSize: 14,
    color: colors.muted,
    marginBottom: 8,
  },
  planCalories: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.accent,
    marginBottom: 12,
  },
  selectButton: {
    backgroundColor: colors.background,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
  },
  selectButtonActive: {
    backgroundColor: colors.primary,
  },
  selectButtonText: {
    color: colors.primary,
    fontWeight: "700",
  },
  selectButtonTextActive: {
    color: "#FFFFFF",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.foreground,
    marginBottom: 12,
    marginTop: 16,
  },
  logButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logButtonText: {
    fontSize: 16,
    color: colors.foreground,
    fontWeight: "600",
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.foreground,
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: colors.muted,
    lineHeight: 20,
  },
})
