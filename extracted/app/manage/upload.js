import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Image, Button, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Stack } from "expo-router";

const THEME = { bg:"#0A0912", card:"#141228", stroke:"#2A2750", text:"#F1F5F9", sub:"#A3A3B2", gold:"#F5C542", primary:"#8B5CF6" };

export default function UploadScreen(){
  const [img, setImg] = useState(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const pick = async ()=>{
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if(status !== "granted"){ Alert.alert("Izin diperlukan"); return; }
    const r = await ImagePicker.launchImageLibraryAsync({ quality:0.8 });
    if(r.canceled) return;
    setImg(r.assets[0].uri);
  };

  const submit = ()=>{
    Alert.alert("OK", `Disimpan (dummy):\nTajuk: ${title}\nButiran: ${desc}\nGambar: ${img ? "Ada" : "Tiada"}`);
    setTitle(""); setDesc(""); setImg(null);
  };

  return (
    <View style={s.container}>
      <Stack.Screen options={{ title:"Upload" }} />
      <View style={s.card}>
        <Text style={s.label}>Tajuk</Text>
        <TextInput style={s.input} value={title} onChangeText={setTitle} placeholder="cth: Gambar Penganjur" placeholderTextColor={THEME.sub} />

        <Text style={s.label}>Butiran</Text>
        <TextInput style={[s.input, {height:100, textAlignVertical:"top"}]} multiline value={desc} onChangeText={setDesc} placeholder="cth: Keterangan ringkas..." placeholderTextColor={THEME.sub} />

        <Text style={s.label}>Gambar</Text>
        {img ? <Image source={{uri:img}} style={{width:"100%",height:180,borderRadius:10,marginBottom:10}} /> : null}
        <View style={{gap:10}}>
          <Button title={img ? "Tukar Gambar" : "Pilih Gambar"} onPress={pick} color={THEME.primary} />
          <Button title="Simpan (Dummy)" onPress={submit} color={THEME.gold} />
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container:{ flex:1, backgroundColor:THEME.bg, padding:16 },
  card:{ backgroundColor:THEME.card, borderWidth:1, borderColor:THEME.stroke, borderRadius:12, padding:14, gap:10 },
  label:{ color:THEME.text, fontWeight:"700" },
  input:{ backgroundColor:"#0f0c1d", color:THEME.text, borderWidth:1, borderColor:"#252041", borderRadius:10, paddingHorizontal:12, paddingVertical:10 }
});
