import React from "react";
import { Text, TextInput, View, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Constants from "expo-constants";
import { LinearGradient } from "expo-linear-gradient";

export default function Index() {
  return (
    <View style={{ flex: 1 }}>
      <LinearGradient colors={["#4c669f", "#3b5998", "#192f6a"]}>
        <View style={styles.container}>
          <TextInput style={styles.search} placeholder="Поиск объявлений..." />
          <Ionicons name="cart" size={32} color="#000" style={styles.cart} />
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 20,
  },
  search: {
    borderWidth: 1,
    width: 250,
    height: 50,
    marginLeft: Constants.statusBarHeight,
    marginTop: Constants.statusBarHeight,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  cart: {
    padding: 10,
    marginRight: 15,
    marginTop: Constants.statusBarHeight,
    backgroundColor: "#fff",
    borderRadius: "25%",
  },
});
