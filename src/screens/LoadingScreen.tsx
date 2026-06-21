import React, { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

import { useRoute, useNavigation } from "@react-navigation/native";

import { getMatchReport } from "../services/reportService";

export default function LoadingScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const { matchId } = route.params;

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const report = await getMatchReport(matchId);

      navigation.replace("Report", {
        report,
      });
    } catch (error) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#2563EB" />

      <Text style={styles.title}>Analyzing Match Data</Text>

      <Text style={styles.subtitle}>
        Processing events, statistics, player performance and tactical
        insights...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    backgroundColor: "#F5F7FA",
  },

  title: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 10,
    textAlign: "center",
    color: "#666",
    lineHeight: 24,
  },
});
