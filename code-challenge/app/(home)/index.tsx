import { SignedIn, SignedOut, useUser } from "@clerk/clerk-expo";
import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ballImage from "../../assets/images/ball.jpg";
import profilePlaceholder from "../../assets/images/profile.png";

export default function Page() {
  const { user } = useUser();

  const displayName = "Player";

  const avatarSource = user?.imageUrl
    ? { uri: user.imageUrl }
    : (profilePlaceholder as any);

  return (
    <View style={{ flex: 1, backgroundColor: "#C9CFB7" }}>
      <SignedIn>
        <ImageBackground
          source={ballImage}
          style={styles.bgImage}
          imageStyle={styles.bgImageStyle}
        >
          <View style={styles.overlay}>
            <SafeAreaView style={{ flex: 1 }}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 140 }}
              >
                {/* TOP BAR */}
                <View style={styles.topRow}>
                  <Image source={profilePlaceholder} style={styles.avatar} />

                  <TouchableOpacity style={styles.moreCircle}>
                    <Feather name="more-vertical" size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>

                {/* GREETING / LEVEL */}
                <View style={styles.greetingBlock}>
                  <Text style={styles.helloText}>Hello 👋</Text>
                  <Text style={styles.nameText}>{displayName}</Text>

                  <View style={styles.levelRow}>
                    <Feather name="star" size={14} color="#F7E15A" />
                    <Text style={styles.levelText}>
                      {"  "}8.9 Tennis game Level
                    </Text>
                  </View>
                </View>

                {/* YOUR BOOKINGS */}
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>Your</Text>
                  <Text style={styles.sectionTitle}>Bookings</Text>

                  <View style={styles.bookingRow}>
                    <View style={styles.bookingCard}>
                      <View style={styles.bookingIconCircle}>
                        <Feather name="circle" size={18} color="#B5D928" />
                      </View>
                      <Text style={styles.bookingTitle}>Flushing Meadows</Text>
                      <Text style={styles.bookingSub}>
                        Sat 21 oct, 14:00–16:00
                      </Text>
                    </View>

                    <View style={styles.bookingCard}>
                      <View style={styles.bookingIconCircle}>
                        <Feather name="circle" size={18} color="#B5D928" />
                      </View>
                      <Text style={styles.bookingTitle}>Gran Slam Grass</Text>
                      <Text style={styles.bookingSub}>
                        Sat 21 oct, 14:00–16:00
                      </Text>
                    </View>
                  </View>
                </View>

                {/* RESERVE YOUR TENNIS COURT */}
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>Reserve Your</Text>
                  <Text style={styles.sectionTitle}>Tennis Court</Text>

                  <View style={styles.reserveCard}>
                    <Text style={styles.reserveTitle}>
                      Select The days available in August
                    </Text>

                    {/* Date pills */}
                    <View style={styles.dateRow}>
                      <View style={styles.dateCircleActive}>
                        <Text style={styles.dateActiveText}>11</Text>
                      </View>
                      {[12, 13, 14, 15].map((d) => (
                        <View key={d} style={styles.dateCircle}>
                          <Text style={styles.dateText}>{d}</Text>
                        </View>
                      ))}
                    </View>

                    {/* Booking now pill */}
                    <View style={styles.bookingNowContainer}>
                      <View style={styles.bookingNowPill}>
                        <View style={styles.bookingNowLeft}>
                          <View style={styles.bookingNowIconCircle}>
                            <Feather name="circle" size={18} color="#B5D928" />
                          </View>
                          <Text style={styles.bookingNowText}>Booking Now</Text>
                        </View>

                        <View style={styles.bookingNowArrowCircle}>
                          <Feather
                            name="arrow-right"
                            size={20}
                            color="#FFFFFF"
                          />
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </ScrollView>
            </SafeAreaView>
          </View>
        </ImageBackground>
      </SignedIn>

      {/* SIGNED OUT STATE */}
      <SignedOut>
        <View style={styles.signedOutWrapper}>
          <Text style={styles.signedOutTitle}>Welcome to Tennis Zone</Text>
          <Text style={styles.signedOutSubtitle}>
            Please sign in to manage your bookings.
          </Text>

          <Link href="/(auth)/sign-in">
            <Text style={styles.authPrimary}>Sign in</Text>
          </Link>
          <Link href="/(auth)/sign-up">
            <Text style={styles.authSecondary}>Sign up</Text>
          </Link>
        </View>
      </SignedOut>
    </View>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    flex: 1,
  },
  bgImageStyle: {
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 10,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  // top bar
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  moreCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },

  // greeting
  greetingBlock: {
    marginBottom: 26,
  },
  helloText: {
    fontSize: 22,
    color: "#FFFFFF",
    marginBottom: 4,
  },
  nameText: {
    fontSize: 34,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  levelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  levelText: {
    color: "#F4F4F4",
    fontSize: 14,
  },

  // sections
  section: {
    marginTop: 26,
  },
  sectionLabel: {
    fontSize: 16,
    color: "#FFFFFF",
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 16,
  },

  // booking cards
  bookingRow: {
    flexDirection: "row",
    gap: 16,
  },
  bookingCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  bookingIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3FCD0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  bookingTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#151515",
    marginBottom: 4,
  },
  bookingSub: {
    fontSize: 12,
    color: "#707070",
  },

  // reserve card
  reserveCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    paddingHorizontal: 20,
    paddingVertical: 22,
    marginTop: 4,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  reserveTitle: {
    fontSize: 15,
    color: "#555555",
    marginBottom: 18,
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 10,
  },
  dateCircleActive: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#D8F75A",
    justifyContent: "center",
    alignItems: "center",
  },
  dateActiveText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111111",
  },
  dateCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.2,
    borderColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  dateText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#7C7C7C",
  },

  bookingNowContainer: {
    marginTop: 4,
  },
  bookingNowPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D8F75A",
    borderRadius: 999,
    paddingLeft: 18,
    paddingVertical: 14,
    justifyContent: "space-between",
  },
  bookingNowLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  bookingNowIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3FCD0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  bookingNowText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111111",
  },
  bookingNowArrowCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },

  // signed out
  signedOutWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    backgroundColor: "#131713",
  },
  signedOutTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  signedOutSubtitle: {
    textAlign: "center",
    color: "#DDDDDD",
    marginBottom: 24,
  },
  authPrimary: {
    color: "#111",
    backgroundColor: "#D8F75A",
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 999,
    fontSize: 16,
    fontWeight: "600",
    overflow: "hidden",
    marginBottom: 10,
  },
  authSecondary: {
    color: "#D8F75A",
    fontSize: 14,
    marginTop: 4,
  },
});
