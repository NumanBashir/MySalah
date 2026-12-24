import { Platform, Text } from "react-native";

const icons = {
  today: {
    fallback: "🕒",
    path: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 6v6l4 2",
  },
  qibla: {
    fallback: "🧭",
    path: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M17 7l-3 7-7 3 3-7z M10 10l4 4",
  },
  duas: {
    fallback: "📖",
    path: "M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15",
  },
  settings: {
    fallback: "⚙️",
    path: "M3 7h3m5 0h10M3 17h10m5 0h3 M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
  },
};

export type TabKey = keyof typeof icons;

export function TabIcon({ name, color }: { name: TabKey; color: string }) {
  const icon = icons[name];
  if (Platform.OS !== "web") {
    return <Text accessible={false} style={{ fontSize: 20 }}>{icon.fallback}</Text>;
  }

  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
      fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={icon.path} />
    </svg>
  );
}
