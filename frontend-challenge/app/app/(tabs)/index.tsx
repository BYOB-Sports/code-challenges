import React, { useMemo, useState } from "react";
import { View, Text, FlatList, Pressable, TextInput } from "react-native";
import { router } from "expo-router";
import { courts } from "../data/courts";

export default function HomeScreen() {
  const [query, setQuery] = useState("");

  const filteredCourts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return courts;
    return courts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.neighborhood.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <View style={{ flex: 1, paddingTop: 60, paddingHorizontal: 16 }}>
      <Text
        style={{
          textAlign: "center",
          color: "white",
          fontSize: 24,
          marginBottom: 12,
        }}
      >
        Tennis Courts
      </Text>

      <TextInput
        placeholderTextColor={"lightgray"}
        placeholder="Search courts or neighborhoods"
        value={query}
        onChangeText={setQuery}
        style={{
          backgroundColor: "white",
          borderWidth: 1,
          borderRadius: 10,
          padding: 18,
          marginBottom: 16,
        }}
      />

      <FlatList
        data={filteredCourts}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/courts/${item.id}`)}
            style={{
              padding: 16,
              backgroundColor: "#eee",
              borderRadius: 12,
              marginBottom: 12,
            }}
          >
            <Text>{item.name}</Text>
            <Text style={{ color: "#666" }}>{item.neighborhood}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
