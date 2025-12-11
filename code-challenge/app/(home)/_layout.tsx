import { Feather } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

function getMeta(name: string) {
  switch (name) {
    case "index":
      return { label: "Home", icon: "home" };
    case "court":
      return { label: "Courts", icon: "map-pin" };
    case "profile":
      return { label: "Profile", icon: "user" };
    default:
      return { label: name, icon: "circle" };
  }
}

const CustomTabBar = ({ state, navigation }: BottomTabBarProps) => {
  return (
    <View pointerEvents="box-none" style={styles.wrapper}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const { label, icon } = getMeta(route.name);

          const onPress = () => {
            if (!isFocused) navigation.navigate(route.name);
          };

          if (isFocused) {
            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                activeOpacity={0.9}
                style={styles.activePill}
              >
                <View style={styles.activeIconWrapper}>
                  <Feather name={icon as any} size={22} color="#111111" />
                </View>
                <Text style={styles.activeLabel}>{label}</Text>
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.8}
              style={styles.inactiveCircle}
            >
              <Feather name={icon as any} size={22} color="#FFFFFF" />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default function Layout() {
  return (
    <Tabs tabBar={(props) => <CustomTabBar {...props} />}>
      <Tabs.Screen name="index" options={{ headerShown: false }} />
      <Tabs.Screen name="court" options={{ headerShown: false }} />
      <Tabs.Screen name="community" options={{ headerShown: false }} />
      <Tabs.Screen name="profile" options={{ headerShown: false }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 26,
    alignItems: "center",
  },
  tabBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
    gap: 12,
    borderRadius: 60,
    backgroundColor: "#20261F",
  },
  activePill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 50,
    backgroundColor: "#FFFFFF",
  },
  activeIconWrapper: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#D8F75A",
  },
  activeLabel: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#111111",
  },
  inactiveCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.10)",
  },
});
