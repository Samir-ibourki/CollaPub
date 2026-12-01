import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {


  return (
    <View>
      <Text style={styles.content}>hello world</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  
});
