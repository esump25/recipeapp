import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function AddRecipe() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [currIng, setCurrIng] = useState('');
  const [currStep, setCurrStep] = useState('');
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [steps, setSteps] = useState<string[]>([]);

  const saveRecipe = async () => {
    if (!name || ingredients.length === 0) return Alert.alert("Wait!", "Give your recipe a name and some ingredients!");
    const existing = await AsyncStorage.getItem('recipes');
    const list = existing ? JSON.parse(existing) : [];
    list.push({ name, ingredients, steps });
    await AsyncStorage.setItem('recipes', JSON.stringify(list));
    router.replace('/');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFDF5' }}>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>New Recipe</Text>
        
        <Text style={styles.label}>Recipe Title</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Mama's Apple Pie" />

        <Text style={styles.label}>Ingredients</Text>
        <View style={styles.row}>
          <TextInput style={[styles.input, { flex: 1, marginTop: 0 }]} value={currIng} onChangeText={setCurrIng} placeholder="1 cup sugar..." />
          <TouchableOpacity style={styles.addBtn} onPress={() => { if(currIng){ setIngredients([...ingredients, currIng]); setCurrIng(''); }}} >
            <Text style={styles.addBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        {ingredients.map((item, i) => <Text key={i} style={styles.listItem}>• {item}</Text>)}

        <Text style={styles.label}>Steps to make it!</Text>
        <View style={styles.row}>
          <TextInput style={[styles.input, { flex: 1, marginTop: 0 }]} value={currStep} onChangeText={setCurrStep} placeholder="Preheat oven..." />
          <TouchableOpacity style={styles.addBtn} onPress={() => { if(currStep){ setSteps([...steps, currStep]); setCurrStep(''); }}} >
            <Text style={styles.addBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        {steps.map((item, i) => <Text key={i} style={styles.listItem}>{i + 1}. {item}</Text>)}

        <TouchableOpacity style={styles.saveBtn} onPress={saveRecipe}>
          <Text style={styles.saveBtnText}>Add to Cookbook </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={{ marginTop: 20 }} onPress={() => router.back()}>
          <Text style={[styles.listItem, { textAlign: 'center', color: '#999' }]}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 25 },
  title: { fontFamily: 'GirlNextDoor', fontSize: 36, color: '#FF8C42', textAlign: 'center' },
  label: { fontFamily: 'GirlNextDoor', fontSize: 24, color: '#FF8C42', marginTop: 25 },
  input: { backgroundColor: '#FFF', padding: 15, borderRadius: 10, marginTop: 10, borderWidth: 1, borderColor: '#FFDA1F', fontFamily: 'GirlNextDoor', fontSize: 18 },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  addBtn: { backgroundColor: '#FFDA1F', padding: 15, marginLeft: 10, borderRadius: 10 },
  addBtnText: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  listItem: { fontFamily: 'GirlNextDoor', fontSize: 20, color: '#555', marginTop: 8, marginLeft: 10 },
  saveBtn: { backgroundColor: '#FF8C42', padding: 20, borderRadius: 30, marginTop: 40, alignItems: 'center' },
  saveBtnText: { color: 'white', fontSize: 24, fontFamily: 'GirlNextDoor' }
});