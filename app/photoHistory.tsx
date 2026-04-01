import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFotos } from "./_layout";

export default function App() {
    const context = useFotos();
    const fotos = context.fotos;
    const desc = context.descricao;
    const local = context.local;
    return (
        <ScrollView>
            {fotos.map((foto, index) => (
                <View key={index} style={styles.container}>
                    <Image source={{uri: foto}} style={styles.image} resizeMode="cover"/>
                    <Text>Descrição: {desc[index]}</Text>
                    <Text>Local: {local[index].latitude}, {local[index].longitude}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    image: {
        width: 300,
        height: 500,
        borderRadius: 30,
    },
});