import { View, Text, StyleSheet, TextInput, Pressable } from "react-native";
import { useState } from "react";
export default function Signup({navigation}){
const [form,setForm]=useState({
    name:'',
    email:'',
    password:''
})
const [error,setError]=useState('')
async function handleSignup(){
    const {name,email,password}=form
    if(!name||!email||!password){
        setError("All fields are required")
        return

    }
    if(!email.includes("@")||!email.includes(".")){
        setError("Invalid Email")
        return

    }
    if(password.length<6){
        setError("Password length must be more than 6")
        return

    }
    try{
        const response=await fetch("https://jsonplaceholder.typicode.com/users",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(form)
        }       
        )
        if(!response.ok){
            throw new Error("Problem in API")
        }


        setError("")
        setForm("")
       
    }
    catch(error){
        setError("Error occured")
    }
}

    return(
        <View style={styles.container}>
            <TextInput
            placeholder="Name..."
            value={form.name}
            onChangeText={(text)=>setForm({...form,name:text})}    
            style={styles.input}      
            />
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
            {error ? <Text>{error}</Text> : null}
            <Pressable onPress={handleSignup} style={styles.button}>
                <Text style={styles.text}>Signup</Text>
            </Pressable>
            <View style={{marginTop:20, justifyContent:'center', flexDirection:'row'}}>
                <Text style={{color:'black'}}>
                    Already have an account?
                </Text >
                <Pressable onPress={()=>navigation.navigate('login')}>
                    <Text style={{color:'blue', fontWeight:'bold', marginLeft:5}}>
                        Login
                    </Text>
                </Pressable>
            </View>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 27,
    marginTop: 40,
    justifyContent: 'center'
  },
  input: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    borderColor: '#ccc',
    backgroundColor: '#fff'
  },
  button: {
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
    borderWidth: 0,
    width: '100%',
    backgroundColor: '#007bff',
    alignItems: 'center'
  },
  text: {
    color: '#fff',
    fontWeight: 'bold'
  }
});
