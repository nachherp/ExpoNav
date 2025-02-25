import { View, Text, Image, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useState, useEffect } from 'react';
import globalStyles from '../styles/global';

export default function CharacterDetail() {
  const { id } = useLocalSearchParams(); // Obtiene el id de los parámetros
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return; // Si no hay id, no hagas la petición

    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then(response => {
        if (!response.ok) throw new Error("Personaje no encontrado");
        return response.json();
      })
      .then(data => {
        setCharacter(data);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
        setCharacter(null); // Personaje no encontrado
      });
  }, [id]);

  if (loading) {
    return <ActivityIndicator size="large" color="#6200ea" style={globalStyles.loader} />;
  }

  if (!character) {
    return (
      <View style={globalStyles.detailContainer}>
        <Text style={globalStyles.detailName}>❌ Personaje no encontrado</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.detailContainer}>
      <Image source={{ uri: character.image }} style={globalStyles.detailImage} />
      <Text style={globalStyles.detailName}>{character.name}</Text>
      <Text style={globalStyles.detailText}>Status: {character.status}</Text>
      <Text style={globalStyles.detailText}>Species: {character.species}</Text>
      <Text style={globalStyles.detailText}>Gender: {character.gender}</Text>
      <Text style={globalStyles.detailText}>Origin: {character.origin.name}</Text>
    </View>
  );
}
