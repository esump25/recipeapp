import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RecipeDetail() {
  const { recipeData } = useLocalSearchParams();
  const router = useRouter();
  const recipe = recipeData ? JSON.parse(recipeData as string) : null;

  const deleteRecipe = async () => {
    Alert.alert("Erase Recipe?", "Are you sure you want to remove this one?", [
      { text: "Keep it", style: "cancel" },
      { text: "Erase", onPress: async () => {
          const saved = await AsyncStorage.getItem('recipes');
          if (saved) {
            const list = JSON.parse(saved);
            const newList = list.filter((r: any) => r.name !== recipe.name);
            await AsyncStorage.setItem('recipes', JSON.stringify(newList));
            router.replace('/');
          }
      }}
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFDF5' }}>
      <ScrollView style={styles.container}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 10 }}>
          <Text style={styles.backBtn}>← Back to Cookbook</Text>
        </TouchableOpacity>
        
        <Text style={styles.title}>{recipe.name}</Text>

        <Text style={styles.header}>You'll need...</Text>
        {recipe.ingredients.map((ing: string, i: number) => (
          <Text key={i} style={styles.itemText}>• {ing}</Text>
        ))}

        <Text style={[styles.header, { marginTop: 30 }]}>Steps to follow...</Text>
        {recipe.steps.map((step: string, i: number) => (
          <Text key={i} style={styles.itemText}>{i + 1}. {step}</Text>
        ))}

        <TouchableOpacity style={styles.deleteBtn} onPress={deleteRecipe}>
          <Text style={styles.deleteText}>Erase this recipe</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 25 },
  backBtn: { fontFamily: 'GirlNextDoor', fontSize: 18, color: '#B08D57' },
  title: { fontFamily: 'GirlNextDoor', fontSize: 40, color: '#FF8C42', marginBottom: 20 },
  header: { fontFamily: 'GirlNextDoor', fontSize: 28, color: '#FFDA1F', marginBottom: 10 },
  itemText: { fontFamily: 'GirlNextDoor', fontSize: 22, color: '#555', marginBottom: 5 },
  deleteBtn: { marginTop: 50, marginBottom: 50, alignSelf: 'center' },
  deleteText: { fontFamily: 'GirlNextDoor', color: '#ff4d4d', fontSize: 18 }
});