import { useContext } from "react";
import { CourtsContext } from "../providers/CourtsProvider";

export function useCourts() {
  return useContext(CourtsContext);
}
