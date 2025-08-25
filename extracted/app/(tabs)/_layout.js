import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Layout(){
  return (
    <Tabs screenOptions={{
      headerShown:false,
      tabBarStyle:{ backgroundColor:'#0B1220', borderTopColor:'#1f2937' },
      tabBarActiveTintColor:'#F5C542',
      tabBarInactiveTintColor:'#9CA3AF',
      tabBarLabelStyle:{ fontSize:12 }
    }}>
      <Tabs.Screen name="home" options={{
        title:'Home',
        tabBarIcon:({color,size})=> <Ionicons name="home" size={size} color={color}/>
      }}/>
      <Tabs.Screen name="inbox" options={{
        title:'Inbox',
        tabBarIcon:({color,size})=> <Ionicons name="mail" size={size} color={color}/>
      }}/>
      <Tabs.Screen name="favorites" options={{
        title:'Favorites',
        tabBarIcon:({color,size})=> <Ionicons name="star" size={size} color={color}/>
      }}/>
      <Tabs.Screen name="menu" options={{
        title:'Menu',
        tabBarIcon:({color,size})=> <Ionicons name="menu" size={size} color={color}/>
      }}/>
    </Tabs>
  );
}
