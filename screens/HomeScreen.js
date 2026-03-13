import React, { useContext } from "react";
import { View, Text, FlatList, Button } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function HomeScreen() {

  const { notes, deleteNote } = useContext(AuthContext);

  return (
    <View style={{flex:1,padding:20}}>

      <FlatList
        data={notes}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>(
          <View style={{marginBottom:10}}>

            <Text>{item.text}</Text>

            <Button
              title="Delete"
              onPress={()=>deleteNote(item.id)}
            />

          </View>
        )}
      />

    </View>
  );
}