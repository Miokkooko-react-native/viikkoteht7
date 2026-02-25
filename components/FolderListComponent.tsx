import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import React, {useState} from 'react'
import { SwipeListView } from 'react-native-swipe-list-view'
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Folder,Item } from '../types/screenProps';



interface SwipeListProps {
  items: Folder[];
  navigation: any;
}


export const FolderSwipeList = ({items, navigation}: SwipeListProps) =>(
    <SwipeListView 
      data={items}
      keyExtractor={item => item.id}
      renderItem={({item}) => (
        <View style = {styles.rowFront}>
            <MaterialIcons name="folder" size={64} color="#000000ff" onPress={() =>
            navigation.push('List', {
      folderId: item.id,
      folderName: item.name  
    })
          }/>
          <Text>{item.name}</Text>
        </View>
      )}
      renderHiddenItem ={()=><View  style={styles.rowBack}/>}
      rightOpenValue={-75}
      disableRightSwipe
      />
)

const styles = StyleSheet.create({

rowFront: {
justifyContent: 'center',
alignItems:'center',
backgroundColor: '#ffffffff',
borderBottomWidth: 1,
borderColor: '#000000ff',
padding: 16,
},
rowBack: {
backgroundColor: '#ddd',
flex: 1,
alignItems: 'flex-end',
justifyContent: 'center',
paddingRight: 20,
},
});
