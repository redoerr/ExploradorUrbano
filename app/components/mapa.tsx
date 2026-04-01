import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { useFotos } from '../_layout';

export const MapContainer = () => {
    const context = useFotos();
    const [location, setLocation] = useState<Location.LocationObjectCoords>();
    const locais = context?.local ?? [];
    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') return;

            let loc = await Location.getCurrentPositionAsync({});
            setLocation(loc.coords);
        })();
    }, []);

    const marcadores = locais.map(loc =>
        `L.marker([${loc.latitude}, ${loc.longitude}]).addTo(map);`
    ).join('\n');
    const mapHtml = `
<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <style>#map { height: 100vh; width: 100vw; margin: 0; padding: 0; }</style>
  </head>
  <body>
    <div id="map"></div>
    <script>
      var map = L.map('map').setView([${location?.latitude ?? 0}, ${location?.longitude ?? 0}], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
      
      L.circleMarker([${location?.latitude ?? 0}, ${location?.longitude ?? 0}], {
        radius: 12, fillColor: "#007AFF", color: "#fff", weight: 3, opacity: 1, fillOpacity: 0.8
      }).addTo(map);

      ${marcadores}
    </script>
  </body>
</html>
`;

    return (
        <View style={styles.container}>
            <WebView
                originWhitelist={['*']}
                source={{ html: mapHtml }}
                style={styles.map}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        flex: 1,
    },
    belowMap: {
        position: 'absolute',
        bottom: 64,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        width: '100%',
        justifyContent: 'center'
    }
});