import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  ImageBackground,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type DayInfo = {
  iso: string;
  label: string;
  number: string;
  monthYear?: string;
};

interface CourtHeroProps {
  backgroundImage: ImageSourcePropType;
  days: DayInfo[];
  selectedDayIndex: number;
  onSelectDay: (index: number) => void;
}

const isSameCalendarDay = (iso: string) => {
  const d = new Date(iso);
  const today = new Date();
  return (
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate()
  );
};

const getMonthYearLabel = (day?: DayInfo) => {
  if (!day) return "";
  if (day.monthYear) return day.monthYear;

  const d = new Date(day.iso);
  return d.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
};

export const CourtHero: React.FC<CourtHeroProps> = ({
  backgroundImage,
  days,
  selectedDayIndex,
  onSelectDay,
}) => {
  const selectedDay = days[selectedDayIndex] ?? days[0];
  const isToday = selectedDay ? isSameCalendarDay(selectedDay.iso) : false;
  const monthYearLabel = getMonthYearLabel(selectedDay);

  return (
    <View style={styles.heroWrapper}>
      <ImageBackground
        source={backgroundImage}
        style={styles.heroImage}
        imageStyle={styles.heroImageStyle}
      >
        <View style={styles.heroOverlay}>
          <View style={styles.heroTopRow}>
            <TouchableOpacity style={styles.heroCircleButton}>
              <Feather name="search" size={18} color="#111" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.heroCircleButton}>
              <Feather name="calendar" size={18} color="#111" />
            </TouchableOpacity>
          </View>

          <Text style={styles.heroTitle}>Courts & schedule</Text>

          <View style={styles.heroDatesRow}>
            {days.map((day, index) => {
              const isSelected = index === selectedDayIndex;
              return (
                <TouchableOpacity
                  key={day.iso}
                  style={styles.dayPill}
                  onPress={() => onSelectDay(index)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.dayLabel,
                      isSelected && styles.dayLabelSelected,
                    ]}
                  >
                    {day.label}
                  </Text>
                  <View
                    style={[
                      styles.dayNumberWrapper,
                      isSelected && styles.dayNumberWrapperSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayNumber,
                        isSelected && styles.dayNumberSelected,
                      ]}
                    >
                      {day.number}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.heroBottomRow}>
            <Text style={styles.heroSubLeft}>
              {isToday && selectedDay
                ? "Today"
                : selectedDay
                ? `${selectedDay.label} ${selectedDay.number}`
                : ""}
            </Text>
            <Text style={styles.heroSubRight}>{monthYearLabel}</Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  heroWrapper: {
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 32,
    overflow: "hidden",
  },
  heroImage: {
    height: 240,
    width: "100%",
  },
  heroImageStyle: {
    resizeMode: "cover",
  },
  heroOverlay: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 20,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  heroTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroCircleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  heroTitle: {
    marginTop: 14,
    fontSize: 24,
    fontFamily: "Inter_600SemiBold",
    color: "#FFFFFF",
    letterSpacing: 0.2,
  },
  heroDatesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    marginHorizontal: -4,
  },
  dayPill: {
    alignItems: "center",
    paddingHorizontal: 4,
  },
  dayLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.65)",
  },
  dayLabelSelected: {
    fontFamily: "Inter_500Medium",
    color: "#FFFFFF",
  },
  dayNumberWrapper: {
    marginTop: 6,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  dayNumberWrapperSelected: {
    backgroundColor: "#D8F75A",
    borderColor: "#D8F75A",
  },
  dayNumber: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: "#FFFFFF",
  },
  dayNumberSelected: {
    color: "#111",
    fontFamily: "Inter_600SemiBold",
  },
  heroBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  heroSubLeft: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  heroSubRight: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
});
