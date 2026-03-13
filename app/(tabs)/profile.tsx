import { View, Text, Button } from "react-native";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Profile() {
  const { user, logout } = useContext(AuthContext);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Username: {user?.username || "Guest"}</Text>

      <Button title="Logout" onPress={logout} />
    </View>
  );
}