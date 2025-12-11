import React from "react";
import { StyleSheet, Text } from "react-native";

const ERROR_RED = "#DC2626";

type Props = {
  message?: string | null;
};

export const AuthErrorMessage: React.FC<Props> = ({ message }) => {
  if (!message) return null;

  return <Text style={styles.error}>{message}</Text>;
};

const styles = StyleSheet.create({
  error: {
    marginTop: 4,
    marginBottom: 14,
    fontSize: 13,
    fontWeight: "600",
    color: ERROR_RED,
    textAlign: "center",
  },
});
