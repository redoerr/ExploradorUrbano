import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFotos } from './_layout';

export default function App() {
    const [desc, setDesc] = useState("");

    const { fotos, salvarDescricaoFoto } = useFotos();
    async function salvarDescricao(){
        salvarDescricaoFoto(desc);
        Alert.alert("Foto salva com sucesso.")
        router.replace('..')
    }
    const ultimaFoto = fotos[fotos.length - 1];
    return (
        <ScrollView>
            <View style={styles.container}>
                <View style={styles.imageContainer}>
                    <Image style={styles.image} source={{ uri: ultimaFoto }}></Image>
                    <Text>Descrição breve da Foto:</Text>
                    <TextInput style={styles.textInput} onChangeText={(e)=> setDesc(e)} value={desc}/>
                    <Button title='Salvar Foto' onPress={() => salvarDescricao()}/>
                </View>
            </View>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center'
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    image: {
        width: 300,
        height: 500,
        borderRadius: 30,
    },
    textInput: {
        height: 40,
        width: 300,
        margin: 12,
        borderWidth: 1,
        padding: 10,
    }
});