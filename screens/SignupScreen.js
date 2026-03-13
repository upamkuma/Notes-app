import React, { useState, useContext } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function SignupScreen({ navigation }) {

  const { signup } = useContext(AuthContext);

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const handleSignup = () => {
    signup(username,password);
  };

  return (
    <View style={{flex:1,justifyContent:"center",padding:20}}>

      <Text>Signup</Text>

      <TextInput
        placeholder="Username"
        onChangeText={setUsername}
        style={{borderWidth:1,marginBottom:10,padding:10}}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
        style={{borderWidth:1,marginBottom:10,padding:10}}
      />

      <Button title="Signup" onPress={handleSignup}/>

      <Text onPress={()=>navigation.navigate("Login")}>
        Already have account? Login
      </Text>

    </View>
  );
}