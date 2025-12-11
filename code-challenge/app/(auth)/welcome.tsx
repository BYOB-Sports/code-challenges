import { Link } from "expo-router";
import React from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthFooterLink } from "@/components/auth/AuthFooterLink";
import { PrimaryButton } from "@/components/auth/PrimaryButton";

const LIME = "#9FE60A";

export default function Welcome() {
  const heroImage = require("../../assets/images/new.jpg");

  return (
    <ImageBackground source={heroImage} style={styles.bg} resizeMode="cover">
      <View style={styles.overlay} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={styles.brandBadge}>
            <Text style={styles.brandText}>Tennis World</Text>
          </View>
        </View>

        <View style={styles.center}>
          <Text style={styles.title}>
            <Text style={styles.titleNormal}>Your </Text>
            <Text style={styles.titleBig}>NEXT </Text>
            <Text style={styles.titleNormal}>match</Text>
          </Text>

          <Text style={styles.subtitle}>
            Book tennis courts near you and keep all your sessions in one place.
          </Text>
        </View>

        <View style={styles.bottom}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Get started</Text>
            <Text style={styles.cardSubtitle}>
              Sign in to continue or create a new account in a few steps.
            </Text>

            <Link href="/(auth)/sign-in" asChild>
              <PrimaryButton
                onPress={() => {}}
                title="Sign in"
                isLoading={false}
                isDisabled={false}
                style={styles.primaryButton}
              />
            </Link>

            <AuthFooterLink
              label="New player?"
              linkText="Create an account"
              href="/(auth)/sign-up"
            />
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  safeArea: {
    flex: 1,
  },

  header: {
    width: "100%",
    paddingTop: 8,
    paddingHorizontal: 24,
    alignItems: "flex-start",
  },
  brandBadge: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.55)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.6)",
  },
  brandText: {
    color: "#E5E7EB",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
  },

  center: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "flex-start",
    paddingTop: 90,
  },

  title: {
    color: "white",
  },
  titleNormal: {
    fontSize: 36,
    fontFamily: "Inter_500Medium",
    color: "white",
    lineHeight: 46,
    letterSpacing: 0.2,
  },
  titleBig: {
    fontSize: 48,
    fontFamily: "Inter_700Bold",
    color: LIME,
    lineHeight: 52,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  subtitle: {
    marginTop: 12,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: "rgba(241,245,249,0.92)",
    maxWidth: 300,
  },

  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 24,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
    color: "#0F172A",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: "#6B7280",
    marginBottom: 16,
  },
  primaryButton: {
    marginTop: 4,
  },
});
