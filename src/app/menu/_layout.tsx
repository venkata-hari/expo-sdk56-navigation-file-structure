import { View, Text } from 'react-native'
import React from 'react'
import { Drawer } from 'expo-router/drawer'
export default function DrawerNavigation() {
  return (
    <Drawer>
        <Drawer.Screen name="settings" options={{ drawerLabel: 'Settings' }} />
        
    </Drawer>
  )
}