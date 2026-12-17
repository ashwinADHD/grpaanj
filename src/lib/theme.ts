export type Theme = "light" | "dark";

export function getTimeBasedTheme(date: Date = new Date()): Theme {
  const hour = date.getHours();
  return hour >= 6 && hour < 18 ? "light" : "dark";
}
