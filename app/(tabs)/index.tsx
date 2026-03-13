import { View, Text, FlatList, Button } from "react-native";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Notes() {
  const { notes, deleteNote } = useContext(AuthContext);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22 }}>My Notes</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginTop: 10 }}>
            <Text>{item.text}</Text>
            <Button title="Delete" onPress={() => deleteNote(item.id)} />
          </View>
        )}
      />
    </View>
  );
}