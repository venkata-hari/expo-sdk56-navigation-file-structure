import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

export default function StackNavigationAuthScreens() {
  return (
    <Stack initialRouteName='login'>
        <Stack.Screen name='login' options={{ headerShown: false }}/>
    </Stack>
  )
}