import React, { useEffectEvent } from "react";
import { Text, View, Pressable} from 'react-native';
import { auth } from "../../Firebase/Config";


function Login(){
    const[mail, setEmail] = useState ([])
    const[password, setPassword] = useState ([])

function onSubmit(){
    auth.createUserWithEmailAndPassword(mail, password)
    .then((response) => {
        setLogin(true);
    })
    .catch(error => {
        setLoginError('Credenciales inválidas.')
    })
}

useEffect(()=>{
    auth.onAuthStateChanged(user =>{
        console.log(user)
    })
}, [])

return(
    <View style={styles.container}>
        <Text>Login</Text>
        <TextInput style={styles.title}
        keyboardType="email-address"
        placeholder="email"
        onChangeText={text => setEmail(text)}
        value={mail}/>
        <TextInput style={styles.title}
        keyboardType="default"
        placeholder="password"
        secureTextEntry={true}
        onChangeText={text => setPassword(text)}
        value={password}/>
        <Pressable onPress={()=> onSubmit()}>
            <Text>Login</Text>
        </Pressable>
    </View>
)

}


export default Login;



