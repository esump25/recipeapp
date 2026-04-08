import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Recipe {
  name: string;
  ingredients: string[];
  steps: string[];
}

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useFocusEffect(
    React.useCallback(() => {
      const loadData = async () => {
        const saved = await AsyncStorage.getItem('recipes');
        if (saved) setRecipes(JSON.parse(saved));
      };
      loadData();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Kitchen Scrapbook</Text>
      
      <FlatList
        data={recipes}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <Link href={{ pathname: "/recipe-detail", params: { recipeData: JSON.stringify(item) } }} asChild>
            <TouchableOpacity style={styles.card}>
              <View>
                <Text style={styles.recipeName}>{item.name}</Text>
                <Text style={styles.recipeMeta}>{item.ingredients.length} ingredients to gather</Text>
              </View>
              <Text style={styles.emoji}>🍊</Text>
            </TouchableOpacity>
          </Link>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No recipes yet... let's cook something up!</Text>}
      />

      <Link href="/add-recipe" asChild>
        <TouchableOpacity style={styles.fab}>
          <Text style={styles.fabText}>+ Add Recipe</Text>
        </TouchableOpacity>
      </Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF5', padding: 20 },
  title: { fontFamily: 'GirlNextDoor', fontSize: 42, color: '#FF8C42', textAlign: 'center', marginVertical: 20, textShadowColor: '#FF8C42', textShadowOffset: { width: 0.5, height: 0.5 }, textShadowRadius: 1,},
  card: { 
    backgroundColor: '#FFFAED', 
    padding: 20, 
    borderRadius: 15, 
    marginBottom: 15, 
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: '#FFDA1F',
    borderStyle: 'dashed',
    width: '90%',
    alignSelf: 'center' // Gives it a "scrapbook" feel
  },
  recipeName: { fontFamily: 'GirlNextDoor', fontSize: 26, color: '#FF8C42' },
  recipeMeta: { fontFamily: 'GirlNextDoor', color: '#B08D57', fontSize: 16 },
  emoji: { fontSize: 24 },
  emptyText: { fontFamily: 'GirlNextDoor', textAlign: 'center', color: '#FF8C42', marginTop: 50, fontSize: 22 },
  fab: { 
    backgroundColor: '#FFDA1F', 
    paddingHorizontal: 30, 
    paddingVertical: 15, 
    borderRadius: 30, 
    position: 'absolute', 
    bottom: 30, 
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 3
  },
  fabText: { fontFamily: 'GirlNextDoor', color: '#FF8C42', fontSize: 20, fontWeight: 'bold' }
});