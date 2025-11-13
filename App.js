import React, { useState } from 'react';
import { StyleSheet, View, Button, Text, TextInput, FlatList } from 'react-native';

export default function App() {
  const [list, setList] = useState([]);
  const [nom, setNom] = useState("");

  const addName = () => {
    if (nom.trim() === "") return; 
    setList([...list, nom]);
    setNom(""); 
  };

  return (
    <View style={Styles.container}>
      <Text style={Styles.text}>Liste des noms :</Text>

      <FlatList
        data={list}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={Styles.item}>{item}</Text>
        )}
      />

      <TextInput
        style={Styles.input}
        placeholder="Saisis un nom..."
        value={nom}
        onChangeText={(e) => setNom(e)}
      />

      <Button title="Ajouter" onPress={addName} />
    </View>
  );
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5FCFF",
  },
  text: {
    fontSize: 20,
    color: 'blue',
    marginBottom: 10,
  },
  item: {
    fontSize: 18,
    padding: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 8,
    marginVertical: 10,
    borderRadius: 5,
  }
});
