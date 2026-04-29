import { Tabs } from "expo-router";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Поиск",
          tabBarActiveTintColor: "#000",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="search"
              size={25}
              color={focused ? "#000" : "#8e8e8f"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favourites/index"
        options={{
          title: "Избранное",
          tabBarActiveTintColor: "#000",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="heart"
              size={25}
              color={focused ? "#000" : "#8e8e8f"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="advertisement/index"
        options={{
          title: "Объявления",
          tabBarActiveTintColor: "#000",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="newspaper"
              size={25}
              color={focused ? "#000" : "#8e8e8f"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="messages/index"
        options={{
          title: "Сообщения",
          tabBarActiveTintColor: "#000",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="paper-plane"
              size={25}
              color={focused ? "#000" : "#8e8e8f"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile/index"
        options={{
          title: "Профиль",
          tabBarActiveTintColor: "#000",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="person"
              size={25}
              color={focused ? "#000" : "#8e8e8f"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
