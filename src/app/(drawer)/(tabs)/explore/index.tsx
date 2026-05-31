import { View, Text, FlatList, useWindowDimensions } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { Card } from 'react-native-paper'
import { fontScale, scale, verticalScale } from '@/utils/responsive'


export default function Explore() {
  const data=[{id:1,text:'a'},{id:2,text:'b'},{id:3,text:'c'},{id:4,text:'d'},{id:5,text:'e'},{id:6,text:'f'},{id:7,text:'g'},{id:8,text:'h'},{id:9,text:'i'},{id:10,text:'j'}]
  const { width } = useWindowDimensions();
  const cardSize = (width - 40) / 4;
  return (
      <View style={{flex:1,backgroundColor:'blue'}}>
        
        <View style={{flex:1,justifyContent:'center',backgroundColor:'orange',alignItems:'center'}}>
          <Text style={{color:'white',fontSize:20}}>Explore</Text>
        </View>
        <View style={{flex:3,justifyContent:'center',backgroundColor:'yellow',alignItems:'center'}}>
           <FlatList numColumns={4}  data={data} keyExtractor={(item)=>item?.id?.toString()} renderItem={({item})=>(
            <Card style={{
              width:cardSize,
              height:cardSize,
              margin:scale(3),
              backgroundColor: 'white',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 8}}>
              <Card.Content>
                <Text style={{fontSize:fontScale(15)}}>{item.text}</Text>
              </Card.Content>
            </Card>
           )}/>
        </View>
        
        <View style={{flex:2,justifyContent:'center',backgroundColor:'green',alignItems:'center'}}>
          <Text style={{color:'balck',fontSize:20}}>Explore</Text>
        </View>
      </View>
  )
}