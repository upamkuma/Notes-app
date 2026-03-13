import React, { useState, useContext } from "react";
import { View, TextInput, Button } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function CreateNoteScreen() {

  const { addNote } = useContext(AuthContext);

  const [note,setNote] = useState("");

  const handleAdd = () => {
    addNote(note);
    setNote("");
  };

  return (
    <View style={{flex:1,padding:20}}>

      <TextInput
        placeholder="Write your note..."
        value={note}
        onChangeText={setNote}
        style={{borderWidth:1,padding:10,marginBottom:10}}
      />

      <Button
        title="Add Note"
        onPress={handleAdd}
      />

    </View>
  );
}