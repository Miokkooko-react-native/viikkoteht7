import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { TopInput } from '../components/TopInput';

import { FolderSwipeList } from '../components/FolderListComponent';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Folder,Item } from '../types/screenProps';
import { useFolders } from '../context/folderContext';

type Props = NativeStackScreenProps<any>;

const MainScreen = ({ navigation }: Props) => {

  const [input, setInput] = useState('');
  const {folders,setFolders} = useFolders();

  const addItem = () => {
    if (input.trim()) {
      setFolders(prev => [
      ...prev,
      { id: Date.now().toString(), name: input.trim(), items: [] }
    ]);
    setInput('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Folders</Text>
      <TopInput input={input} placeholder={'add a folder'} setInput={setInput} addItem={addItem} />
      <FolderSwipeList 
  items={folders} 
  navigation={navigation} 
/>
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  }
});


export default MainScreen;