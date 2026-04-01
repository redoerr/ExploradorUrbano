import { router } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, View } from 'react-native';
import { MapContainer } from './components/mapa';

export default function App() {
    return (
        <View style={styles.container}>
            <MapContainer></MapContainer>
            <View style={styles.belowMap}>
                <Button title="Tire uma foto" onPress={() =>  router.navigate("/camera")} />
                <Button title="Acessar historico de Foto" onPress={() => router.navigate("/photoHistory")}/>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    belowMap: {
        position: 'absolute',
        bottom: 64,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        width: '100%',
        justifyContent: 'center',
        padding: 20
    }
});