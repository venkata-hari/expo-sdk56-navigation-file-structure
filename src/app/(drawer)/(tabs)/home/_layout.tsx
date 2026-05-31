import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Stack, useNavigation } from 'expo-router'
import { DrawerActions } from 'expo-router/react-navigation';



export default function StackNavigation() {
  const navigation=useNavigation()
  return (
    <Stack screenOptions={{
        headerRight: () => (
          <TouchableOpacity    
          onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
          style={{ marginLeft: 8 }}>
            <Text style={{ color: 'blue' }}>Menu</Text>
          </TouchableOpacity>
        ),
      }}>
        <Stack.Screen name="index" options={{ headerTitle: 'Home' }} />
        <Stack.Screen name="details" options={{ headerTitle: 'Details' }} />
    </Stack>
  )
}