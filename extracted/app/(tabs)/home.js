import SignInSwitch from "../components/SignInSwitch";
import React, { useEffect, useRef, useState } from "react";
import { ScrollView, View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, Linking, Image, Alert } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const BRAND = {
  bg: "#0B1220",
  card: "#131C2E",
  cardSoft: "#0F172A",
  primary: "#F5C542",
  text: "#E5E7EB",
  sub: "#9CA3AF",
  line: "#1F2937",
};

const HERO = [
  "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
];

// Tapisan – 4 item kecil (ikut mockup)
const TAPISAN = [
  { key:"org",  title:"Pertubuhan",  icon:"business" },
  { key:"pay",  title:"Pembayaran",   icon:"card" },
  { key:"stat", title:"Status",       icon:"shield-checkmark" },
  { key:"apt",  title:"Janji Temu",   icon:"calendar" },
];

// Video Pilihan – 2 kad + 2 chip
const VIDEO_CARDS = [
  {
    key:"v1",
    title:"Benta Terkini",
    sub:"Maklumat Semasa",
    img:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop",
    url:"https://youtu.be/dQw4w9WgXcQ",
  },
  {
    key:"v2",
    title:"Perktad TerkIni",
    sub:"Bërcrîva Temmî",
    img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
    url:"https://youtu.be/dQw4w9WgXcQ",
  },
];
const VIDEO_CHIPS = [
  { key:"c1", title:"Benta Terkini", sub:"Maklumat Semasa" },
  { key:"c2", title:"Pengumuman",    sub:"Informasi Terkini" },
];

// Eksplorasi – ikon warna-warni dua lajur
// Eksplorasi baharu – Sertai Bersama (BM, 4 lajur)
// Eksplorasi baharu – Sertai Bersama (BM, 4 lajur)
const EXPLORE = [
  { key:"task",   title:"Tugas",     icon:"check-decagram",    color:"#f59e0b" },
  { key:"discuss",title:"Bincang",   icon:"forum",             color:"#2196f3" },
  { key:"poll",   title:"Undian",    icon:"poll",              color:"#4caf50" },
  { key:"blog",   title:"Blog",      icon:"book-open-variant", color:"#9c27b0" },
  { key:"talk",   title:"Bicara",    icon:"microphone",        color:"#f44336" },
  { key:"quiz",   title:"Kuiz",      icon:"help-circle",       color:"#e91e63" },
  { key:"pledge", title:"Ikrar",     icon:"hand-heart",        color:"#10b981" },
  { key:"prime",  title:"Utama",     icon:"star-circle",       color:"#03a9f4" },
  { key:"camp",   title:"Kempen",    icon:"bullhorn",          color:"#ff9800" },
  { key:"pod",    title:"Podcast",   icon:"podcast",           color:"#8bc34a" },
  { key:"group",  title:"Kumpulan",  icon:"account-group",     color:"#7c3aed" },
  { key:"state",  title:"Negeri",    icon:"map-marker",        color:"#60a5fa" },
];

export default function Home(){
  // sementara: ganti dengan auth sebenar
  const [user, setUser] = useState(null);

  // slider auto
  const [idx, setIdx] = useState(0);
  const t = useRef(null);
  useEffect(()=>{
    t.current = setInterval(()=> setIdx(p => (p+1)%HERO.length), 4000);
    return ()=> t.current && clearInterval(t.current);
  },[]);

  return (
    <ScrollView style={{flex:1, backgroundColor:BRAND.bg}} contentContainerStyle={{paddingBottom:24}}>
      {
/* ===== HERO FULL TOP + TEXT OVERLAY (patched) ===== */
<View style={{marginTop:0}}>
  <ImageBackground
    source={{ uri: HERO[idx] }}
    style={{ height: 340, width: "100%", justifyContent: "flex-end" }}
    imageStyle={{ borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }}
  >
    <SignInSwitch user={user} />

    {/* overlay gelap untuk jelas teks */}
    <View style={{ ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.35)" }} />
    {/* teks kiri atas */}
    <View style={{ padding: 24, alignItems: "flex-start" }}>
      <Text style={{ color:"#fff", fontSize: 34, fontWeight: "900", lineHeight: 36 }}>
        Selamat Datang
      </Text>
      <Text style={{ color:"#fff", fontSize: 22, fontWeight: "700", marginTop: 6 }}>
        Wilayah Kekuasaan Belerang Merah
      </Text>
    </View>
  </ImageBackground>
  {/* dot indicator slider */}
  <View style={{ flexDirection:"row", gap:6, marginTop:10, alignSelf:"center" }}>
    {HERO.map((_, i) => (
      <View key={i} style={{
        width:6, height:6, borderRadius:3,
        backgroundColor: i===idx ? "#F5C542" : "#374151"
      }}/>
    ))}
  </View>
</View>

/* Tapisan kecil (4 kotak) */}
      <Text style={s.section}>Tapisan</Text>
      <View style={s.tapisGrid}>
        {TAPISAN.map(it=>(
          <Pressable key={it.key} style={s.tapisCard} android_ripple={{color:"#111827"}}>
            <Ionicons name={it.icon} size={22} color={BRAND.text}/>
            <Text style={s.tapisText}>{it.title}</Text>
          </Pressable>
        ))}
      </View>

      {/* Video Pilihan */}
      <Text style={s.section}>Video Pilihan</Text>
      {/* dua kad besar sebelah-sebelah */}
      <View style={s.videoRow}>
        {VIDEO_CARDS.map(v=>(
          <Pressable key={v.key} onPress={()=>Linking.openURL(v.url)} style={s.videoCard}>
            <Image source={{uri:v.img}} style={s.videoThumb}/>
            <View style={s.playBadge}><Ionicons name="play" size={14} color="#0B1220"/></View>
            <View style={s.vMeta}>
              <Text style={s.vTitle}>{v.title}</Text>
              <Text style={s.vSub}>{v.sub}</Text>
            </View>
          </Pressable>
        ))}
      </View>
      {/* dua chip kecil di bawah */}
      <View style={s.chipsRow}>
        {VIDEO_CHIPS.map(c=>(
          <View key={c.key} style={s.chip}>
            <Text style={s.chipTitle}>{c.title}</Text>
            <Text style={s.chipSub}>{c.sub}</Text>
          </View>
        ))}
      </View>

      {/* Eksplorasi ikon warna-warni */}
      <Text style={s.section}>Sertai Bersama</Text>
      <Text style={s.helper}>Libatkan diri dalam aktiviti negara</Text>
      <View style={s.exploreGrid}>
        {EXPLORE.map(i=>(
          <Pressable key={i.key} style={s.exploreItem}>
            <View style={[s.exploreIcon,{backgroundColor:i.color}]}>
              <MaterialCommunityIcons name={i.icon} size={22} color="#0B1220"/>
            </View>
            <Text numberOfLines={2} style={s.exploreText}>{i.title}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{height:12}}/>
    </ScrollView>
  );
}

const CARD_RADIUS = 14;

const s = StyleSheet.create({
  header:{ flexDirection:"row", alignItems:"center", gap:12, paddingHorizontal:16, paddingTop:14, paddingBottom:10 },
  avatar:{ width:32,height:32,borderRadius:16, backgroundColor:"#F5C542", alignItems:"center",justifyContent:"center" },
  brand:{ color:"#FFF1BF", fontWeight:"800", fontSize:16 },
  welcome:{ color:BRAND.sub, fontSize:12 },
  signIn:{ backgroundColor:"#FFD34D", paddingHorizontal:12, paddingVertical:6, borderRadius:10 },

  heroWrap:{ paddingHorizontal:16, marginTop:6 },
  heroImg:{ width:"100%", height:width*0.42 },
  dots:{ position:"absolute", bottom:10, width:"100%", flexDirection:"row", justifyContent:"center", gap:6 },
  dot:{ width:8, height:8, borderRadius:4, backgroundColor:"#344054" },

  section:{ color:BRAND.text, fontWeight:"800", fontSize:18, paddingHorizontal:16, marginTop:18, marginBottom:10 },
  helper:{ color:BRAND.sub, fontSize:12, paddingHorizontal:16, marginTop:-6, marginBottom:10 },

  // Tapisan kecil 4 lajur
  tapisGrid:{ paddingHorizontal:16, flexDirection:"row", flexWrap:"wrap", gap:12 },
  tapisCard:{
    width:(width-16*2-12*3)/4, backgroundColor:BRAND.card, borderRadius:12,
    alignItems:"center", justifyContent:"center", paddingVertical:14, gap:6
  },
  tapisText:{ color:BRAND.text, fontSize:11, textAlign:"center", fontWeight:"700" },

  // Video
  videoRow:{ paddingHorizontal:16, flexDirection:"row", gap:12 },
  videoCard:{ flex:1, backgroundColor:BRAND.card, borderRadius:CARD_RADIUS, overflow:"hidden" },
  videoThumb:{ width:"100%", height:84 },
  playBadge:{
    position:"absolute", top:70, left:10, backgroundColor:"#F5C542",
    width:22, height:22, borderRadius:6, alignItems:"center", justifyContent:"center"
  },
  vMeta:{ padding:10 },
  vTitle:{ color:BRAND.text, fontWeight:"800" },
  vSub:{ color:BRAND.sub, fontSize:11, marginTop:2 },

  chipsRow:{ paddingHorizontal:16, flexDirection:"row", gap:12, marginTop:10 },
  chip:{
    flex:1, backgroundColor:"#0E1729", borderRadius:12, borderWidth:1, borderColor:BRAND.line,
    paddingHorizontal:12, paddingVertical:10
  },
  chipTitle:{ color:"#E7C65A", fontWeight:"800" },
  chipSub:{ color:BRAND.sub, fontSize:11, marginTop:4 },

  // Explore grid 2 lajur
  exploreGrid:{ paddingHorizontal:16, flexDirection:"row", flexWrap:"wrap", columnGap:12, rowGap:12, marginTop:4 },
  exploreItem:{ width:(width-16*2-12*3)/4, backgroundColor:BRAND.cardSoft, borderRadius:12, paddingVertical:10, paddingHorizontal:8, minHeight:72, alignItems:"center", justifyContent:"center" },
  exploreIcon:{ width:26, height:26, borderRadius:7, alignItems:"center", justifyContent:"center", marginBottom:6 },
  exploreText:{ color:BRAND.text, fontWeight:"700", fontSize:11, lineHeight:14, textAlign:"center" }
});
