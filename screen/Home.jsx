import { View, Text, StyleSheet, FlatList } from "react-native";
import { useEffect, useState } from "react";
export default function Home(){
    const [user,setUser]=useState([])
    const [error,setError]=useState(null)

    useEffect(()=>{
        handleuser()
    },[])

    async function handleuser(){
        try{
            const response=await fetch("https://jsonplaceholder.typicode.com/users")
            const data=await response.json()
            setUser(data)
        }
        catch(error){
            setError("Nothing fetched")
        }

    }
    return(
        <View style={styles.container}>
            <FlatList
            data={user}
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>{
                return(
                    <View style={styles.card}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.email}>{item.email}</Text>
                    </View>
                )
            }}

            />
        </View>
    )
}
const styles=StyleSheet.create({
 container:{
    flex:1,
    padding:22,

 },
 card:{
    padding:20,
    borderWidth:1,
    borderRadius:22,
    marginBottom:15,
 },
 name:{
    fontSize:16,
    fontWeight:'bold'
 },
  email:{
    fontSize:13
 }
})