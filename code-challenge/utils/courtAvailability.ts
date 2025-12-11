export type AvailabilitySlot = {
  date: string;
  display: string;
};

export const formatAvailability = (
  availabilityObject: any
): AvailabilitySlot[] => {
  if (!availabilityObject) return [];

  const allSlots = Object.entries(availabilityObject).flatMap(
    ([date, slots]: [string, any]) => {
      return (slots || [])
        .filter((slot: any) => slot.status === "Available")
        .map((slot: any) => ({
          date: new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          }),
          display: `${slot.start_time} | $${slot.price.toFixed(2)}`,
        }));
    }
  );

  return allSlots.slice(0, 8);
};
