import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TextInput,
} from "react-native";
import { RefreshControl } from "react-native";

import { useMatches } from "../hooks/useMatches";
import MatchCard from "../components/MatchCard";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

export default function MatchListScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  //   const { data, isLoading, error } = useMatches();
  const { data, isLoading, error, refetch, isRefetching } = useMatches();

  const [search, setSearch] = useState("");

  const filteredMatches = useMemo(() => {
    const matches = data || [];

    return matches.filter((match: any) => {
      const query = search.trim().toLowerCase();

      return (
        match.homeTeam.toLowerCase().includes(query) ||
        match.awayTeam.toLowerCase().includes(query)
      );
    });
  }, [data, search]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading World Cup Matches...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Failed to load matches</Text>
      </View>
    );
  }
  if (!isLoading && filteredMatches.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No matches found</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.header}>FIFA World Cup 2018</Text>

      <TextInput
        placeholder="Search team..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      <FlatList
        data={filteredMatches}
        keyExtractor={(item) => String(item.matchId)}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
        renderItem={({ item }) => (
          <MatchCard
            homeTeam={item.homeTeam}
            awayTeam={item.awayTeam}
            date={item.date}
            onPress={() =>
              navigation.navigate("Loading", {
                matchId: item.matchId,
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F5F7FA",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 15,
  },

  searchInput: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  loadingText: {
    marginTop: 12,
  },

  errorText: {
    color: "red",
    fontSize: 16,
  },
});
