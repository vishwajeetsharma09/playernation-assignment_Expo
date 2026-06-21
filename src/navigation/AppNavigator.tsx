import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MatchListScreen from "../screens/MatchListScreen";
import LoadingScreen from "../screens/LoadingScreen";
import ReportScreen from "../screens/ReportScreen";

export type RootStackParamList = {
  Matches: undefined;

  Loading: {
    matchId: number;
  };

  Report: {
    report: any;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Matches"
        screenOptions={{
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen
          name="Matches"
          component={MatchListScreen}
          options={{
            title: "World Cup Matches",
          }}
        />

        <Stack.Screen
          name="Loading"
          component={LoadingScreen}
          options={{
            title: "Generating Report",
          }}
        />

        <Stack.Screen
          name="Report"
          component={ReportScreen}
          options={{
            title: "Match Report",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
