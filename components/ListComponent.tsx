import { StatusBar } from 'expo-status-bar';
import { Checkbox } from 'expo-checkbox';
import { Button, StyleSheet, Text, TextInput, View, Pressable } from 'react-native';
import React, { useState } from 'react'
import { SwipeListView } from 'react-native-swipe-list-view'
import { Item } from '../types/screenProps';
import Collapsible from 'react-native-collapsible';
import { ScrollView } from 'react-native';

interface SwipeListProps {
  items: Item[];
}

export const SwipeList = ({ items }: SwipeListProps) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [openInstructions, setOpenInstructions] = useState<Record<string, boolean>>({});
  const [openIngredients, setOpenIngredients] = useState<Record<string, boolean>>({});
  const [stars, setStars] = useState<Record<string, number>>({});

  function itemPressed(id: string) {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  function instructionPressed(id: string) {
    setOpenInstructions(prev => ({
      ...prev, [id]: !prev[id],
    }))
  }

  function ingredientsPressed(id: string) {
    setOpenIngredients(prev => ({
      ...prev, [id]: !prev[id],
    }))
  }

  function starPressed(id: string, star: number) {
    setStars(prev => ({
      ...prev, [id]: star,
    }))
  }

  return (
    <View style = {{flex: 1}}>
      
    <SwipeListView
      data={items}
      keyExtractor={item => item.idMeal}
      renderItem={({ item }) => (

        <Pressable onPress={() => itemPressed(item.idMeal)}>
          <View style={styles.rowFront}>
            <View style={styles.row}>
              <Text>{item.strMeal}</Text>
              <Checkbox
                style={styles.checkBox}
                value={checkedItems[item.idMeal]}
                onValueChange={(val) =>
                  setCheckedItems(prev => ({ ...prev, [item.idMeal]: val }))
                }
              />
            </View>
            
            <Collapsible collapsed={!checkedItems[item.idMeal]}>
              <View>
                <View style={styles.starRow}>
                  <Pressable onPress={() => starPressed(item.idMeal, 1)}>
                    <Text style={styles.star}>{stars[item.idMeal] >= 1 ? '★' : '☆'}</Text>
                  </Pressable>
                  <Pressable onPress={() => starPressed(item.idMeal, 2)}>
                    <Text style={styles.star}>{stars[item.idMeal] >= 2 ? '★' : '☆'}</Text>
                  </Pressable>
                  <Pressable onPress={() => starPressed(item.idMeal, 3)}>
                    <Text style={styles.star}>{stars[item.idMeal] >= 3 ? '★' : '☆'}</Text>
                  </Pressable>
                  <Pressable onPress={() => starPressed(item.idMeal, 4)}>
                    <Text style={styles.star}>{stars[item.idMeal] >= 4 ? '★' : '☆'}</Text>
                  </Pressable>
                  <Pressable onPress={() => starPressed(item.idMeal, 5)}>
                    <Text style={styles.star}>{stars[item.idMeal] >= 5 ? '★' : '☆'}</Text>
                  </Pressable>
                </View>
              </View>
            </Collapsible>
            <Collapsible collapsed={!openItems[item.idMeal]}>
              <View style={styles.dropDown}>
                <View style={styles.button}>
                  <Button title="Check instructions" onPress={() => instructionPressed(item.idMeal)} />
                </View>
                <Collapsible collapsed={!openInstructions[item.idMeal]}>
                  
    <Text>{item.strInstructions}</Text>

                </Collapsible>
                <View style={styles.button}>
                  <Button title="Check Ingredients" onPress={() => ingredientsPressed(item.idMeal)} />
                </View>
                <Collapsible collapsed={!openIngredients[item.idMeal]}>
                  <View>

                    {Array.isArray(item.strIngredient) &&
                      item.strIngredient.map((ingredient, i) => (
                        <Text key={i}>{ingredient}</Text>
                      ))}
                  </View>
                </Collapsible>
              </View>
            </Collapsible>
          </View>
        </Pressable>
      )}
      renderHiddenItem={() => <View style={styles.rowBack} />}
      rightOpenValue={-75}
      disableRightSwipe
      disableLeftSwipe
    />
    </View>
  )
}

const styles = StyleSheet.create({

  rowFront: {
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 3,
    borderColor: '#eee',
    padding: 16,
  },
  rowBack: {
    backgroundColor: '#ddd',
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  checkBox: {
    alignItems: 'flex-start'
  },
  dropDown: {
    paddingVertical: 8,
  },
  button: {
    marginBottom: 10,
    width: 300,
    alignItems: 'center',
    justifyContent: 'center'
  },
  star: {
    fontSize: 20
  },
  starRow: {
    flexDirection: 'row',
  },
  instructions: {
    maxHeight: 300,
    marginTop: 8,
    marginBottom: 8
  }
});
