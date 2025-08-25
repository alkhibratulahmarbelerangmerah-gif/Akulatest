import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Button, FlatList, Alert } from "react-native";
import { Stack } from "expo-router";

const THEME = { bg:"#0A0912", card:"#141228", stroke:"#2A2750", text:"#F1F5F9", sub:"#A3A3B2", gold:"#F5C542" };

const DUMMY = [
  { id:"M-0001", name:"Ali Taib", ic:"900101-01-1111" },
  { id:"M-0002", name:"Siti Aminah", ic:"920202-01-2222" },
  { id:"M-0003", name:"Hamdan Salleh", ic:"880303-01-3333" },
];

export default function EditScreen(){
  const [data, setData] = useState(DUMMY);
  const [sel, setSel] = useState(null);

  const save = ()=>{
    Alert.alert("OK", "Perubahan (dummy) disimpan.");
    setSel(null);
  };

  return (
    <View style={s.container}>
      <Stack.Screen options={{ title:"Edit Data" }} />
      <FlatList
        data={data}
        keyExtractor={(i)=>i.id}
        contentContainerStyle={{paddingBottom:24}}
        renderItem={({item})=>(
          <View style={s.row}>
            <Text style={s.id}>{item.id}</Text>
            <View style={{flex:1}}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.ic}>{item.ic}</Text>
            </View>
            <Button title="Edit" color={THEME.gold} onPress={()=> setSel(item)} />
          </View>
        )}
        ListFooterComponent={
          sel && (
            <View style={s.card}>
              <Text style={s.title}>Edit: {sel.id}</Text>
              <TextInput style={s.input} value={sel.name} onChangeText={(v)=> setSel({...sel, name:v})} />
              <TextInput style={s.input} value={sel.ic} onChangeText={(v)=> setSel({...sel, ic:v})} />
              <Button title="Simpan (Dummy)" color={THEME.gold} onPress={()=>{
                setData(prev=> prev.map(x=> x.id===sel.id ? sel : x));
                save();
              }} />
            </View>
          )
        }
      />
    </View>
  );
}

const s = StyleSheet.create({
  container:{ flex:1, backgroundColor:THEME.bg, padding:16 },
  row:{ flexDirection:"row", alignItems:"center", gap:12, backgroundColor:THEME.card, borderWidth:1, borderColor:THEME.stroke, padding:12, borderRadius:12, marginBottom:10 },
  id:{ color:"#99A1BD", width:80, fontWeight:"700" },
  name:{ color:THEME.text, fontWeight:"800" },
  ic:{ color:THEME.sub },
  card:{ backgroundColor:THEME.card, borderWidth:1, borderColor:THEME.stroke, borderRadius:12, padding:14, gap:10, marginTop:6 },
  title:{ color:THEME.text, fontWeight:"900" },
  input:{ backgroundColor:"#0f0c1d", color:THEME.text, borderWidth:1, borderColor:"#252041", borderRadius:10, paddingHorizontal:12, paddingVertical:10 }
});
