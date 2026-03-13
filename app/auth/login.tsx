import { View, Text, TextInput, Button } from "react-native";
import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={{ flex:1,justifyContent:"center",padding:20 }}>
      <Text>Login</Text>

      <TextInput placeholder="Username" onChangeText={setUsername} />
      <TextInput placeholder="Password" onChangeText={setPassword} />

      <Button title="Login" onPress={() => login(username,password)} />
    </View>
  );
}