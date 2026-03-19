import React from "react";
import { Pressable, Image, StyleSheet } from "react-native";

import htloto from "../../assets/htloto.png";

export default function LottoCard({ onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={htloto} style={styles.image} resizeMode="cover" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "red",
    borderRadius: 12,
    overflow: "hidden",
    width: 280,
    maxWidth: "100%",
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 12
  }
});