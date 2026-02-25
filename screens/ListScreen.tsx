import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react'
import { TopInput } from '../components/TopInput';
import { SwipeList} from '../components/ListComponent';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigationProps';
import searchRecipe, { searchRandomRecipe } from '../components/searchComponent';

import { useFolders } from '../context/folderContext';
type ListScreenProps = NativeStackScreenProps<RootStackParamList, 'List'>;


const ListScreen = ({route}: ListScreenProps) => {
  const {folders,setFolders} = useFolders();
    const [input, setInput] = useState('');
    const {folderId, folderName } = route.params;

    const folderItems = folders.find(f => f.id === folderId)?.items || [];

    const addItem = async (query: string) => {
  if (!query) return;

  if(query==='random') {
    const item = await searchRandomRecipe();
  if (!item) return;

  setFolders(prev =>
    prev.map(f =>
      f.id === folderId
        ? { ...f, items: [...f.items, item] } 
        : f
    )
  );

  setInput(''); 
  }

  const item = await searchRecipe(query);
  if (!item) return;

  setFolders(prev =>
    prev.map(f =>
      f.id === folderId
        ? { ...f, items: [...f.items, item] } 
        : f
    )
  );

  setInput(''); 
};


  


    return (
        <View style={styles.container}>
            <Text style={styles.title}>{folderName}</Text>
            <TopInput input={input} placeholder={'add recipe (ex. risotto)'} setInput={setInput} addItem={() =>addItem(input)} />
              <Button title={"Surprise me!"} onPress={()=> addItem('random')}/>
            <SwipeList items={folderItems} />
            <StatusBar style="auto" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 60,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
    },

});
export default ListScreen;