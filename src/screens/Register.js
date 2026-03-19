import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  FlatList,
  Alert,
  ScrollView
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCountryCallingCode, getCountries } from "libphonenumber-js";
import * as countryList from "country-codes-list";

const API = "https://boletapp-production.up.railway.app";

export default function Register({ navigation }) {

  const countries = useMemo(() => {
    const validISOs = getCountries();

    return Object.entries(
      countryList.customList("countryCode", "{countryNameEn}")
    )
      .filter(([iso]) => validISOs.includes(iso))
      .map(([iso, name]) => ({
        name,
        code: "+" + getCountryCallingCode(iso)
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const [selectedCountry, setSelectedCountry] = useState(
    countries.find((c) => c.code === "+509") || countries[0]
  );

  const [showPicker, setShowPicker] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isAdult, setIsAdult] = useState(false);

  const fullPhone = `${selectedCountry.code}${phone}`;

  const handleRegister = async () => {

    if (!isAdult) {
      Alert.alert("Ou dwe gen 18 lane oswa plis.");
      return;
    }

    if (phone.length < 6 || password.length !== 4) {
      Alert.alert("Verifye nimewo telefòn ak PIN.");
      return;
    }

    try {

      const res = await fetch(`${API}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phone: fullPhone.trim(),
          password: password.trim()
        })
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("❌", data.message || "Enskripsyon echwe");
        return;
      }

      if (data.token) {
        await AsyncStorage.setItem("token", data.token);
      }

      await AsyncStorage.setItem("user", JSON.stringify(data.user));
      await AsyncStorage.setItem("userId", String(data.user.id));

      navigation.replace("Game");

    } catch (err) {
      console.log(err);
      Alert.alert("❌ Erè pandan ou te kreye kont la");
    }
  };

  return (

    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.form}>

        <Text style={styles.title}>Ouvè yon kont</Text>

        {/* PHONE */}
        <View style={styles.phoneRow}>

          <Pressable
            style={styles.code}
            onPress={() => setShowPicker(!showPicker)}
          >
            <Text style={styles.codeText}>{selectedCountry.code}</Text>
          </Pressable>

          <TextInput
            placeholder="Antre nimewo telefòn"
            keyboardType="number-pad"
            style={styles.phoneInput}
            value={phone}
            onChangeText={(text)=>setPhone(text.replace(/\D/g,""))}
          />

        </View>

        {/* COUNTRY LIST */}
        {showPicker && (

          <FlatList
            style={styles.countryList}
            data={countries}
            keyExtractor={(item,index)=>index.toString()}
            renderItem={({item}) => (

              <Pressable
                style={styles.countryOption}
                onPress={()=>{

                  setSelectedCountry(item);
                  setShowPicker(false);

                }}
              >
                <Text>{item.name} ({item.code})</Text>
              </Pressable>

            )}
          />

        )}

        {/* PIN */}
        <TextInput
          placeholder="Chwazi PIN (4 chif)"
          keyboardType="number-pad"
          maxLength={4}
          style={styles.pinInput}
          value={password}
          onChangeText={(text)=>setPassword(text.replace(/\D/g,""))}
        />

        {/* AGE CHECK */}
        <Pressable
          style={styles.checkbox}
          onPress={()=>setIsAdult(!isAdult)}
        >
          <Text style={styles.checkboxText}>
            {isAdult ? "☑" : "☐"} Mwen gen 18 lane oswa plis
          </Text>
        </Pressable>

        {/* REGISTER BUTTON */}
        <Pressable
          style={styles.button}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>OUVÈ YON KONT</Text>
        </Pressable>

        {/* LOGIN BUTTON */}
        <Pressable onPress={()=>navigation.navigate("Login")}>
          <Text style={styles.altBtn}>
            RANTRE SOU KONT OU
          </Text>
        </Pressable>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container:{
    flexGrow:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#f6f6f6",
    padding:20
  },

  form:{
    width:"100%",
    maxWidth:400,
    backgroundColor:"#fff",
    padding:25,
    borderRadius:14,
    shadowColor:"#000",
    shadowOpacity:0.1,
    shadowRadius:10,
    elevation:4
  },

  title:{
    fontSize:26,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:25
  },

  phoneRow:{
    flexDirection:"row",
    alignItems:"center",
    gap:10
  },

  code:{
    backgroundColor:"#000",
    paddingVertical:12,
    paddingHorizontal:16,
    borderRadius:8
  },

  codeText:{
    color:"#fff",
    fontWeight:"bold"
  },

  phoneInput:{
    flex:1,
    height:50,
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:8,
    paddingHorizontal:12
  },

  pinInput:{
    height:50,
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:8,
    paddingHorizontal:12,
    marginTop:15
  },

  countryList:{
    maxHeight:200,
    marginTop:10,
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:8
  },

  countryOption:{
    padding:12,
    borderBottomWidth:1,
    borderColor:"#eee"
  },

  checkbox:{
    marginTop:20
  },

  checkboxText:{
    fontSize:15
  },

  button:{
    backgroundColor:"#c6ccd4",
    padding:16,
    borderRadius:30,
    marginTop:25
  },

  buttonText:{
    textAlign:"center",
    fontWeight:"bold",
    fontSize:16
  },

  altBtn:{
    marginTop:20,
    textAlign:"center",
    color:"#ffc107",
    fontWeight:"bold",
    fontSize:16
  }

});