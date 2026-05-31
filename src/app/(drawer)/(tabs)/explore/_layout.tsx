import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

export default function ExploreStackNaviagtion() {
  return (
    <Stack screenOptions={{ headerRight: () => (
          <View style={{ marginLeft: 8 }}>
            <Text style={{ color: 'blue' }}>Menu</Text>
          </View>
        )}}>
        <Stack.Screen name="index" options={{ headerTitle: 'Explore' }} />
    </Stack>
  )
}