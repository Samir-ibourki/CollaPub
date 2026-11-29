import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Chip, Screen, StatusBadge, Text } from "@/components/ui";
import { useTheme } from "@/theme";

const ALL_STATUSES = [
  "pending",
  "negotiating",
  "accepted",
  "in_progress",
  "completed",
  "rejected",
  "cancelled",
];

// Themed placeholder home screen + design system preview
export default function HomeScreen() {
  const { spacing } = useTheme();
  const [selectedFilter, setSelectedFilter] = useState("all");

  return (
    <Screen padded>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { gap: spacing.lg, paddingVertical: spacing.lg },
        ]}
      >
        <View style={{ gap: spacing.xs }}>
          <Text variant="eyebrow" color="accent">
            Editorial Obsidian
          </Text>
          <Text variant="h1">CollaPub Home</Text>
          <Text variant="body" color="secondary">
            Theme tokens, Outfit + Work Sans typography, and Phosphor status
            badges preview.
          </Text>
        </View>

        <View style={{ gap: spacing.sm }}>
          <Text variant="h3">Filter Chips</Text>
          <View style={[styles.wrapRow, { gap: spacing.sm }]}>
            {["all", "fashion", "tech", "casablanca"].map((key) => (
              <Chip
                key={key}
                label={key.charAt(0).toUpperCase() + key.slice(1)}
                selected={selectedFilter === key}
                onPress={() => setSelectedFilter(key)}
              />
            ))}
          </View>
        </View>

        <View style={{ gap: spacing.sm }}>
          <Text variant="h3">Collaboration Statuses</Text>
          <View style={[styles.wrapRow, { gap: spacing.sm }]}>
            {ALL_STATUSES.map((status) => (
              <StatusBadge key={status} status={status} />
            ))}
          </View>
        </View>

        <View style={{ gap: spacing.sm }}>
          <Button title="Primary Action" onPress={() => {}} fullWidth />
          <Button
            title="Brand Accent Action"
            variant="accent"
            onPress={() => {}}
            fullWidth
          />
          <Button
            title="Secondary Outline"
            variant="secondary"
            onPress={() => {}}
            fullWidth
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
  wrapRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
});
