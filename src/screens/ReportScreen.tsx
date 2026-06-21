import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

import { useRoute } from "@react-navigation/native";

export default function ReportScreen() {
  const route = useRoute<any>();

  const report = route.params?.report?.report;

  if (!report) {
    return (
      <View style={styles.center}>
        <Text>No report available</Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Match Summary</Text>

        <Text style={styles.body}>{report.summary}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Key Moments</Text>

        {report.keyMoments?.map((moment: string, index: number) => (
          <View key={index} style={styles.timelineItem}>
            <Text style={styles.timelineText}>⚽ {moment}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Standout Players</Text>

        {report.standoutPlayers?.map((player: any, index: number) => (
          <View key={index} style={styles.playerCard}>
            <Text style={styles.playerTitle}>⭐ Player #{player.playerId}</Text>

            <Text>Goals: {player.goals}</Text>

            <Text>Passes: {player.passes}</Text>

            <Text>Shots: {player.shots}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tactical Analysis</Text>

        <Text style={styles.body}>{report.tacticalAnalysis}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Coaching Insights</Text>

        {report.actionableInsights?.map((insight: string, index: number) => (
          <Text key={index} style={styles.insight}>
            💡 {insight}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#F5F7FA",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  pageTitle: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  body: {
    lineHeight: 24,
    fontSize: 15,
  },

  timelineItem: {
    marginBottom: 10,
  },

  timelineText: {
    fontSize: 15,
  },

  playerCard: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#F7F9FC",
    marginBottom: 10,
  },

  playerTitle: {
    fontWeight: "700",
    marginBottom: 5,
  },

  insight: {
    marginBottom: 10,
    lineHeight: 22,
  },
  generated: {
    marginBottom: 20,
    color: "#666",
  },
});
