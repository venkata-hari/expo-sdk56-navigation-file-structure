import { View, Text, Touchable, TouchableOpacity, StatusBar } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';


export default function Login() {
    const router = useRouter();
  return (
    <View style={{flex:1,backgroundColor:'yellow'}}>
    <StatusBar/> 
      <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <TouchableOpacity onPress={() => router.replace('/(drawer)/(tabs)/home')} 
      style={{padding:10,width:'50%',borderRadius:10,  maxWidth: 350,backgroundColor:'blue'}} 
     >
        <Text style={{color:'white',textAlign:'center',fontWeight:800}}>Login</Text>
      </TouchableOpacity>
      </View>
    
    </View>
  )
}