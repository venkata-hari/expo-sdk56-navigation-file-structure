import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';

import React from 'react';
import { router } from 'expo-router';

import { View } from 'react-native';
import { DrawerContentScrollView, DrawerItem } from 'expo-router/build/react-navigation/drawer';

function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView
      {...props}
      style={{ backgroundColor: 'white' }}  
    >
      
      <DrawerItem label="Help" labelStyle={{ color: 'black' }}
        onPress={() => {
          props.navigation.closeDrawer();
          router.push('/screens/help'); 
        }}
      />
      <DrawerItem
        label="Settings"
        labelStyle={{ color: 'black' }}
        onPress={() => {
          props.navigation.closeDrawer();
          router.push('/screens/settings');
        }}
      />
     
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: 'white' }}> 
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          drawerStyle: { backgroundColor: 'white' },  
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            title: 'Home',
          }}
        />
        
      </Drawer>
    </GestureHandlerRootView>
  );
}