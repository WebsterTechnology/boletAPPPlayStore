import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView
} from "react-native";

export default function PlayPage() {

  const [mode, setMode] = useState("yon_chif");

  return (

    <View style={styles.container}>

      {/* MODE SELECTOR */}
      <View style={styles.modeSelector}>

        <Pressable
          style={[
            styles.modeButton,
            mode === "yon_chif" && styles.activeButton
          ]}
          onPress={() => setMode("yon_chif")}
        >
          <Text style={styles.buttonText}>Yon Chif</Text>
        </Pressable>

        <Pressable
          style={[
            styles.modeButton,
            mode === "de_chif" && styles.activeButton
          ]}
          onPress={() => setMode("de_chif")}
        >
          <Text style={styles.buttonText}>De Chif</Text>
        </Pressable>

        <Pressable
          style={[
            styles.modeButton,
            mode === "maryaj" && styles.activeButton
          ]}
          onPress={() => setMode("maryaj")}
        >
          <Text style={styles.buttonText}>Maryaj</Text>
        </Pressable>

        <Pressable
          style={[
            styles.modeButton,
            mode === "twa_chif" && styles.activeButton
          ]}
          onPress={() => setMode("twa_chif")}
        >
          <Text style={styles.buttonText}>Twa Chif</Text>
        </Pressable>

        <Pressable
          style={[
            styles.modeButton,
            mode === "katchif" && styles.activeButton
          ]}
          onPress={() => setMode("katchif")}
        >
          <Text style={styles.buttonText}>Katchif</Text>
        </Pressable>

      </View>

      {/* CONTENT */}
      <ScrollView style={styles.content}>

        {mode === "yon_chif" && (
          <Text style={styles.modeTitle}>Mode: Yon Chif</Text>
        )}

        {mode === "de_chif" && (
          <Text style={styles.modeTitle}>Mode: De Chif</Text>
        )}

        {mode === "maryaj" && (
          <Text style={styles.modeTitle}>Mode: Maryaj</Text>
        )}

        {mode === "twa_chif" && (
          <Text style={styles.modeTitle}>Mode: Twa Chif</Text>
        )}

        {mode === "katchif" && (
          <Text style={styles.modeTitle}>Mode: Katchif</Text>
        )}

      </ScrollView>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 16
  },

  modeSelector: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16
  },

  modeButton: {
    flex: 1,
    backgroundColor: "#444",
    padding: 12,
    borderRadius: 6,
    alignItems: "center"
  },

  activeButton: {
    backgroundColor: "#ffcc00"
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold"
  },

  content: {
    flex: 1
  },

  modeTitle: {
    color: "#fff",
    fontSize: 20,
    textAlign: "center",
    marginTop: 40
  }

});