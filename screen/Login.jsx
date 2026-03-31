import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";
import { useState } from "react";
export default function Login({navigation}){
    const [form,setForm]=useState({
        email:'',
        password:''
    })
    const [error,setError]=useState(null)
    const [loading,setLoading]=useState(false)

    async function handleLogin(){
        const {email,password}=form
        try{
            setError(null)
            setLoading(true)
            const response=await fetch("https://jsonplaceholder.typicode.com/users",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(form)
            })
            if(!response.ok){
                throw new Error("Problem in API")
            }
            setForm('')
            navigation.navigate('home')
            
        }
        catch(error){
            setError("Problem Occured")
        }
        finally{
            setLoading(false)
        }
    }
    
    return(
        <View style={styles.container}>
            <TextInput
            value={form.email}
            placeholder="Email..."
            onChangeText={(text)=>setForm({...form,email:text})}
            style={styles.input}
            />
            <TextInput
            value={form.password}
            placeholder="Password..."
            onChangeText={(text)=>setForm({...form,password:text})}
            style={styles.input}
            />
            <Pressable onPress={handleLogin} style={styles.button}>
                <Text style={styles.text}>Login</Text>
            </Pressable>
<View style={{ marginTop: 20, flexDirection: 'row', justifyContent: 'center' }}>
  <Text style={{ color: '#100f0fe3' }}>
    Don't have any account? 
  </Text>

  <Pressable onPress={() => navigation.navigate("signup")}>
    <Text style={{ color: '#3b08e5', marginLeft: 5 }}>
      Signup
    </Text>
  </Pressable>
</View>
 {error&&<Text style={{color:'red'}}>{error}</Text>}
        </View>
    )
}
const styles=StyleSheet.create({
container:{
    marginTop:20,
    justifyContent:'center',
    padding:25,
    flex:1
},
input:{
    marginBottom:10,
    borderRadius:22,
    borderWidth:1,
    backgroundColor:'#f2f2f2',
    width:'100%',
    padding:25,
    alignContent:'center'
},
button:{
    marginTop:20,
    borderWidth:2,
    width:'100%',
    backgroundColor:'blue',
    borderRadius:22,
    padding:17,
    alignItems:'center'

},
text:{
    fontSize:15,
    fontWeight:'bold',
    color:'white'
}
})