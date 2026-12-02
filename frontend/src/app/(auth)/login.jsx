import { StyleSheet, Text, View } from "react-native"

export default function LoginScreen(){
   return(
    <>
    <View style={styles.view}>
      <Text >hello login</Text>
    </View>
    </>
  )
}
const styles = StyleSheet.create({
  view:{
    flex:1,
    alignItems:"center",
    justifyContent:"center"

  }
})