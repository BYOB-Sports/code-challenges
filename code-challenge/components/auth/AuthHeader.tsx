import React from "react";
import { StyleSheet, Text, View } from "react-native";

const BRAND_LIME = "#9FE60A";
const TEXT_DARK = "#0F172A";
const TEXT_MUTED = "#6B7280";

interface AuthHeaderProps {
  appBrand: string;
  title: string;
  subtitle: string;
}

export const AuthHeader: React.FC<AuthHeaderProps> = ({
  appBrand,
  title,
  subtitle,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.brandPill}>
        <Text style={styles.brandText}>{appBrand}</Text>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  brandPill: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(159, 230, 10, 0.12)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  brandText: {
    fontSize: 12,
    fontWeight: "600",
    color: BRAND_LIME,
    letterSpacing: 0.4,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: TEXT_DARK,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: TEXT_MUTED,
  },
});
