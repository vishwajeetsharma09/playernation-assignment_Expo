import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";

interface Props {
  homeTeam: string;
  awayTeam: string;
  date: string;
  onPress: () => void;
}

export default function MatchCard({
  homeTeam,
  awayTeam,
  date,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.header}>
        <Text style={styles.team}>{homeTeam}</Text>

        <Text style={styles.vs}>VS</Text>

        <Text style={styles.team}>{awayTeam}</Text>
      </View>

      <Text style={styles.date}>{new Date(date).toDateString()}</Text>

      <View style={styles.footer}>
        <Text style={styles.reportText}>Generate Match Report →</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 4,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  team: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
  },

  vs: {
    marginHorizontal: 12,
    fontWeight: "800",
    color: "#888",
  },

  date: {
    marginTop: 14,
    textAlign: "center",
    color: "#666",
  },

  footer: {
    marginTop: 16,
  },

  reportText: {
    color: "#2563EB",
    fontWeight: "600",
    textAlign: "center",
  },
});
