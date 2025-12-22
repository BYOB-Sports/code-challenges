import Animated from "react-native-reanimated";

export function TennisSpinner() {
  return (
    <Animated.Text
      style={{
        fontSize: 36,

        animationName: {
          "0%": { transform: [{ rotate: "0deg" }] },
          "100%": { transform: [{ rotate: "360deg" }] },
        },
        animationIterationCount: "infinite",
        animationDuration: "1000ms",
      }}
    >
      🎾
    </Animated.Text>
  );
}
