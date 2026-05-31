import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { router, Stack } from 'expo-router'
import { Ionicons } from '@expo/vector-icons';
export default function ScreenNavigation() {
  return (
   <Stack  screenOptions={{
    headerShown: true,

    headerLeft: () => (
      <TouchableOpacity
        onPress={() => router.back()}
        style={{ marginRight:8,marginTop:3 }}
      >
        <Ionicons name="arrow-back" size={20} color="black" />
      </TouchableOpacity>
    ),
  }}>
    <Stack.Screen name='help' options={{headerShown:true}}/>
    <Stack.Screen name='settings' options={{headerShown:true}}/>
   </Stack>
  )
}