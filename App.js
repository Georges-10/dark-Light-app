import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
const nuit = require("./assets/moon.png");
const jour = require("./assets/sun.png");
export default function App() {
  const [toggle, setTogle] = useState(true);
  return (
    <View
      style={{
        ...styles.container,
        backgroundColor: toggle ? "#ecf0f1" : "#2c3e50",
      }}
    >
      {toggle ? (
        <Image
          source={jour}
          style={styles.image}
        />
      ) : (
        <Image
          source={nuit}
          style={styles.image}
        />
      )}
      <Pressable
        onPress={() => setTogle((prev) => !prev)}
        style={{
          backgroundColor: "#1382c2",
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <Text
          style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}
        >
          passer au mode {toggle ? "nuit" : "jour"}
        </Text>
      </Pressable>
      <Text style={{ color: toggle ? "#000" : "#fff" }}>
        Open up App.js to start working on your app!
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ecf0f1",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 16,
  },
});
