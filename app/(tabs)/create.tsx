import { View, TextInput, Button } from "react-native";
import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function CreateNote() {
  const { addNote } = useContext(AuthContext);
  const [note, setNote] = useState("");

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Write your note..."
        value={note}
        onChangeText={setNote}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <Button
        title="Add Note"
        onPress={() => {
          addNote(note);
          setNote("");
        }}
      />
    </View>
  );
}