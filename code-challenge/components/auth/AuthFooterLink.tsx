import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const PRIMARY_BLUE = "#2563EB";
const TEXT_MUTED = "#6B7280";

type Props = {
  label: string;
  linkText: string;
  href: string;
};

export const AuthFooterLink: React.FC<Props> = ({ label, linkText, href }) => {
  return (
    <View style={styles.footerRow}>
      <Text style={styles.footerText}>{label} </Text>
      <Link href={href} asChild>
        <TouchableOpacity>
          <Text style={styles.footerLink}>{linkText}</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
};

const styles = StyleSheet.create({
  footerRow: {
    marginTop: 28,
    flexDirection: "row",
    justifyContent: "center",
  },
  footerText: {
    fontSize: 14,
    color: TEXT_MUTED,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: "700",
    color: PRIMARY_BLUE,
  },
});
