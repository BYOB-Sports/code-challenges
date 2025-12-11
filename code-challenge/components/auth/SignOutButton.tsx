import { useClerk } from "@clerk/clerk-expo";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router"; // Import router for native navigation
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export const SignOutButton = () => {
  const { signOut } = useClerk();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("(auth)/welcome");
    } catch (err) {
      console.error("Error signing out:", JSON.stringify(err, null, 2));
      alert("Logout failed. Please try again.");
    }
  };

  return (
    <TouchableOpacity
      style={signoutStyles.logoutButton}
      onPress={handleSignOut}
      activeOpacity={0.8}
    >
      <Feather name="log-out" size={20} color="#fff" />
      <Text style={signoutStyles.logoutButtonText}>Log Out</Text>
    </TouchableOpacity>
  );
};

const signoutStyles = StyleSheet.create({
  logoutButton: {
    flexDirection: "row",
    backgroundColor: "#d9534f",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 10,
    shadowColor: "#d9534f",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 5,
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
