import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

export default function StackNavigation() {
  return (
    <Stack screenOptions={{
        headerRight: () => (
          <TouchableOpacity style={{ marginLeft: 8 }}>
            <Text style={{ color: 'blue' }}>Menu</Text>
          </TouchableOpacity>
        ),
      }}>
        <Stack.Screen name="index" options={{ headerTitle: 'Home' }} />
        <Stack.Screen name="details" options={{ headerTitle: 'Details' }} />
    </Stack>
  )
}