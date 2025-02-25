import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import globalStyles from '../styles/global';

export default function HomeScreen() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(response => response.json())
      .then(data => {
        setCharacters(data.results);
        setLoading(false);
      })
      .catch(error => console.error(error));
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#6200ea" style={globalStyles.loader} />;
  }

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={globalStyles.characterCard}
            onPress={() => router.push({ pathname: "/characters/[id]", params: { id: item.id.toString() } })}
          >
            <Image source={{ uri: item.image }} style={globalStyles.image} />
            <Text style={globalStyles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
