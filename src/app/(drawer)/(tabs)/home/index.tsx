
import React, { useEffect } from 'react'
import { View, Text, FlatList,StyleSheet, useWindowDimensions, ScrollView } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { Card, Chip } from 'react-native-paper';
import { router } from 'expo-router';
const styles = StyleSheet.create({
  button: {
    backgroundColor: 'white',
    padding: 10,
    width:60,
    height:40,
    marginHorizontal: 5,
    borderRadius: 8,
    justifyContent: 'center', 
    alignItems: 'center',   
  },
  text: {
    color: 'white',
    fontSize: 12,
    textTransform: 'capitalize',
    fontWeight: '600',
  },
});
export default function Index() {
  const[numColumns,setNumColumns]=React.useState(3)
  const {width}=useWindowDimensions()
  useEffect(() => {
    if (width >= 900){
      setNumColumns(6)
    }
    else if (width >= 600){
      setNumColumns(4)
    }
    else {
      setNumColumns(3)
    }
  }, [width])
 
    const data = [
    { id: 1, text: '1' }, { id: 2, text: '2' },
    { id: 3, text: '3' }, { id: 4, text: '4' },
    { id: 5, text: '5' }, { id: 6, text: '6' },
    { id: 7, text: '7' }, { id: 8, text: '8' },
    { id: 9, text: '9' }, { id: 10, text: '10' },
    { id: 11, text: '11' }, { id: 12, text: '12' },
    { id: 13, text: '13' }, { id: 14, text: '14' },
    { id: 15, text: '15' }, { id: 16, text: '16' },
    { id: 17, text: '17' }, { id: 18, text: '18' },
    { id: 19, text: '19' }, { id: 20, text: '20' },
    { id: 21, text: '21' }, { id: 22, text: '22' },
    { id: 23, text: '23' }, { id: 24, text: '24' },
    { id: 25, text: '25' }, { id: 26, text: '26' },
    { id: 27, text: '27' }, { id: 28, text: '28' },
  ]
  const tabs=[
    {id:1,text:'1 rows'},
    {id:2,text:'2 rows'},
    {id:3,text:'3 rows'},
    {id:4,text:'4 rows'},
    {id:5,text:'5 rows'},
    {id:6,text:'6 rows'},
  ]
  
  return (
   <SafeAreaView style={{flex:1,backgroundColor:'orange',padding:5}}>
    <View style={{flex:0.08}}> 
   <ScrollView horizontal showsHorizontalScrollIndicator={false}>
   <Card>
   <Card.Actions>
   {tabs.map(tab=>(
    <Chip 
   style={{backgroundColor:numColumns===tab.id?'orange':'blue'}} 
   textStyle={{color:'white',fontWeight:'800'}} 
   key={tab.id} onPress={()=>setNumColumns(tab.id)}>{tab.text}</Chip>
   ))}
     </Card.Actions>
     </Card>
  </ScrollView>
  </View>

   <FlatList 
  numColumns={numColumns} 
  data={data}
  key={numColumns} 
  style={{flex:1}}
    keyExtractor={(item) => item.id.toString()}
  ListHeaderComponent={()=><View><Text style={{color:'white',fontSize:14,fontWeight:"800",textTransform:'capitalize',textAlign:'center'}}>{numColumns+" rows"}</Text></View>}
  renderItem={({item}) => (
    <Card  onPress={()=>router.push('/home/details')} style={{flex:1,backgroundColor:'blue',height:60,justifyContent:'center',alignItems:'center',margin:5}}>
      <Card.Actions>
        <Text style={styles.text}>{item.text+";;"}</Text>
      </Card.Actions>
    </Card>
  )}

  ListEmptyComponent={<Text>No Items found</Text>}
/>

   </SafeAreaView>

  )
}