// app/(app)/profile.tsx

import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useUser } from "@clerk/clerk-expo";
import { Feather } from "@expo/vector-icons";
import { SignOutButton } from "../../components/auth/SignOutButton";

const ProfileScreen = () => {
  const { isLoaded, user } = useUser();

  if (!isLoaded || !user) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  const userFirstName = user.firstName || "Player";
  const userEmail = user.primaryEmailAddress?.emailAddress || "Not set";
  const userFullName = user.fullName || "Not set";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerEyebrow}>Profile</Text>
            <Text style={styles.headerTitle}>{userFirstName}</Text>

            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Feather name="zap" size={12} color="#111" />
                <Text style={styles.badgeText}>Tennis Zone Member</Text>
              </View>

              <View style={styles.badgeSecondary}>
                <Feather name="star" size={12} color="#111" />
                <Text style={styles.badgeSecondaryText}>Level 8.9</Text>
              </View>
            </View>
          </View>

          <View style={styles.avatarWrapper}>
            <Image
              source={require("../../assets/images/profile.png")}
              style={styles.avatarImage}
            />
          </View>
        </View>

        {/* ACCOUNT CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <Feather name="mail" size={18} color="#666" />
              <Text style={styles.infoLabel}>Email</Text>
            </View>
            <Text style={styles.infoValue}>{userEmail}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <Feather name="user" size={18} color="#666" />
              <Text style={styles.infoLabel}>Full Name</Text>
            </View>
            <Text style={styles.infoValue}>{userFullName}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <Feather name="shield" size={18} color="#666" />
              <Text style={styles.infoLabel}>Account Type</Text>
            </View>
            <Text style={styles.infoValue}>Clerk Auth</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Tennis Stats</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Bookings</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={styles.statValue}>Hard</Text>
              <Text style={styles.statLabel}>Fav Surface</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={styles.statValue}>$450</Text>
              <Text style={styles.statLabel}>This Month</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={styles.statValue}>4.9</Text>
              <Text style={styles.statLabel}>Avg Rating</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Settings</Text>

          <TouchableOpacity style={styles.actionRow}>
            <View style={styles.actionLeft}>
              <Feather name="clock" size={18} color="#111" />
              <Text style={styles.actionText}>Booking History</Text>
            </View>
            <Feather name="chevron-right" size={18} color="#aaa" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.actionRow}>
            <View style={styles.actionLeft}>
              <Feather name="credit-card" size={18} color="#111" />
              <Text style={styles.actionText}>Payment Methods</Text>
            </View>
            <Feather name="chevron-right" size={18} color="#aaa" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.actionRow}>
            <View style={styles.actionLeft}>
              <Feather name="settings" size={18} color="#111" />
              <Text style={styles.actionText}>Preferences</Text>
            </View>
            <Feather name="chevron-right" size={18} color="#aaa" />
          </TouchableOpacity>
        </View>

        <View style={styles.logoutCard}>
          <Text style={styles.logoutTitle}>Sign Out</Text>
          <Text style={styles.logoutDescription}>
            You will be logged out of Tennis Zone on this device.
          </Text>

          <SignOutButton />
        </View>

        <View style={{ height: 50 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FB",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#777",
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  headerLeft: {
    flex: 1,
  },
  headerEyebrow: {
    color: "#999",
    fontSize: 12,
    textTransform: "uppercase",
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#111",
    marginTop: 2,
  },
  badgeRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8FEC2",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: "600",
    color: "#111",
  },
  badgeSecondary: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF3C0",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeSecondaryText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: "600",
    color: "#111",
  },
  avatarWrapper: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#eee",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E8E8E8",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
    marginBottom: 15,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    alignItems: "center",
  },
  infoLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: "#666",
  },
  infoValue: {
    fontSize: 14,
    color: "#111",
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 6,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statItem: {
    flexBasis: "48%",
    backgroundColor: "#F4F5F7",
    borderRadius: 14,
    padding: 14,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
  },
  statLabel: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 14,
    alignItems: "center",
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  actionText: {
    color: "#111",
    fontSize: 15,
    fontWeight: "500",
  },

  logoutCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E8E8E8",
  },
  logoutTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#D9534F",
    marginBottom: 6,
  },
  logoutDescription: {
    fontSize: 13,
    color: "#666",
    marginBottom: 16,
  },
});
