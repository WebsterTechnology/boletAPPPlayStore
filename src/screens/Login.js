import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Image,
  ScrollView,
  Alert
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCountryCallingCode, getCountries } from "libphonenumber-js";
import * as countryList from "country-codes-list";

import logo from "../../assets/icon.png";

const API = "https://boletapp-production.up.railway.app";

export default function Login({ navigation }) {

  const countries = useMemo(() => {
    const validISOs = getCountries();

    return Object.entries(
      countryList.customList("countryCode", "{countryNameEn}")
    )
      .filter(([iso]) => validISOs.includes(iso))
      .map(([iso, name]) => ({
        name,
        iso,
        code: "+" + getCountryCallingCode(iso)
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const [selectedCountry, setSelectedCountry] = useState(
    countries.find((c) => c.code === "+509") || countries[0]
  );

  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {

    const fullPhone = `${selectedCountry.code}${phone}`;

    if (phone.length < 6) {
      Alert.alert("Error", "Tanpri antre nimewo telefòn ou");
      return;
    }

    if (!/^\d{4}$/.test(pin)) {
      Alert.alert("Error", "PIN nan dwe gen 4 chif");
      return;
    }

    try {

      setLoading(true);

      const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: fullPhone,
          password: pin
        })
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Login failed", data.message || "Login echwe");
        return;
      }

      await AsyncStorage.setItem("token", data.token);
      await AsyncStorage.setItem("userId", String(data.user.id));
      await AsyncStorage.setItem("userPhone", fullPhone);

      if (data.user?.isAdmin) {
        navigation.replace("Admin");
      } else {
        navigation.replace("Game");
      }

    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Erè pandan login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>Konekte</Text>

      <Image source={logo} style={styles.logo} />

      <TextInput
        style={styles.input}
        placeholder="Nimewo telefòn"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={(t) => setPhone(t.replace(/\D/g, ""))}
      />

      <TextInput
        style={styles.input}
        placeholder="PIN (4 chif)"
        keyboardType="numeric"
        secureTextEntry
        maxLength={4}
        value={pin}
        onChangeText={(t) => setPin(t.replace(/\D/g, ""))}
      />

      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>
          {loading ? "Ap konekte..." : "RANTRE SOU KONT OU"}
        </Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Register")}>
        <Text style={styles.create}>
          OUVÈ YON KONT
        </Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10
  },

  logo: {
    width: 80,
    height: 80,
    marginBottom: 20
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12
  },

  button: {
    width: "100%",
    backgroundColor: "#c6ccd4",
    padding: 14,
    borderRadius: 25,
    alignItems: "center"
  },

  buttonText: {
    fontWeight: "bold",
    fontSize: 16
  },

  create: {
    marginTop: 20,
    color: "#ffc107",
    fontWeight: "bold"
  }
});