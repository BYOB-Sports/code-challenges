import { CourtCard } from "@/components/courts/CourtCard";
import { CourtHero } from "@/components/courts/CourtHero";
import { CourtSearchBar } from "@/components/courts/CourtSearchBar";
import { COURTS } from "@/data/courts";
import { CourtType } from "@/utils/courtImages";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ballImage from "@/assets/images/courts.jpg";

const isSameCalendarDay = (iso: string, today: Date) => {
  const d = new Date(iso);
  return (
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate()
  );
};

const CourtsScreen = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const days = useMemo(() => {
    const firstCourt: CourtType | undefined = COURTS[0];
    if (!firstCourt || !firstCourt.availability) return [];

    const keys = Object.keys(firstCourt.availability).sort();

    return keys.map((iso) => {
      const d = new Date(iso);
      const weekday = d
        .toLocaleDateString("en-US", { weekday: "short" })
        .slice(0, 3);

      return {
        iso,
        label: weekday,
        number: String(d.getDate()),
        monthYear: d.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        }),
      };
    });
  }, []);

  useEffect(() => {
    if (!days.length) return;

    const today = new Date();
    const idx = days.findIndex((day) => isSameCalendarDay(day.iso, today));

    if (idx >= 0) {
      setSelectedDayIndex(idx);
    } else {
      setSelectedDayIndex(0);
    }
  }, [days]);

  const filteredCourts = useMemo(
    () =>
      COURTS.filter((court) =>
        court.name.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [searchQuery]
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {days.length > 0 && (
          <CourtHero
            backgroundImage={ballImage}
            days={days}
            selectedDayIndex={selectedDayIndex}
            onSelectDay={setSelectedDayIndex}
          />
        )}

        <View style={styles.sheet}>
          <CourtSearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFilterPress={() => {
              console.log("Filter pressed");
            }}
          />

          {filteredCourts.map((court) => (
            <CourtCard
              key={court.court_id}
              court={court}
              onPress={() => router.push(`/court/${court.court_id}`)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CourtsScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F8F9F6",
  },
  scrollContent: {
    paddingBottom: 120,
  },
  sheet: {
    marginTop: -26,
    paddingTop: 22,
    paddingHorizontal: 16,
    paddingBottom: 32,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: "#F8F9F6",
  },
});
