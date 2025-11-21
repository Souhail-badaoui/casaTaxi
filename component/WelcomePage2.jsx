import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';


export default function App() {
    const router = useRouter();
return (
<ImageBackground style={styles.bg}>
<View style={styles.container}>
<Text style={styles.title}>Bienvenue sur Petit Taxi Casa</Text>
<Text style={styles.subtitle}>Votre course en un clic, à la mode casablancaise.</Text>


<View style={styles.card}>
<MaterialCommunityIcons name="taxi" style={styles.icon} />
<View style={{ flex: 1 }}>
<Text style={styles.cardTitle}>Réservez facilement</Text>
<Text style={styles.cardSubtitle}>Trouvez et commandez le petit taxi le plus proche en quelques secondes.</Text>
</View>
</View>


<View style={styles.card}>
<MaterialCommunityIcons name="map-marker-path" style={styles.icon} />
<View style={{ flex: 1 }}>
<Text style={styles.cardTitle}>Suivez votre course</Text>
<Text style={styles.cardSubtitle}>Visualisez l'arrivée de votre taxi en temps réel sur la carte.</Text>
</View>
</View>


<View style={styles.card}>
<MaterialCommunityIcons name="map" style={styles.icon} />
<View style={{ flex: 1 }}>
<Text style={styles.cardTitle}>Expérience authentique</Text>
<Text style={styles.cardSubtitle}>Plongez dans l'ambiance unique des rues de Casablanca.</Text>
</View>
</View>


<TouchableOpacity style={styles.button} onPress={() => router.push("/home")}>
<Text style={styles.buttonText}>Commencer</Text>
</TouchableOpacity>
</View>
</ImageBackground>
);
}


const styles = StyleSheet.create({
bg: { flex: 1, width: '100%', height: '100%', backgroundColor: '#061226' },
container: { flex: 1, padding: 20, justifyContent: 'center' },
title: { color: 'white', fontSize: 35, textAlign: 'center', fontWeight: 'bold',marginBottom: 30, },
subtitle: { color: '#bfcbd6', fontSize: 14, textAlign: 'center', marginBottom: 80, position: 'relative', top: -20, },
card: {
flexDirection: 'row',
backgroundColor: 'rgba(136, 135, 135, 0.3)',
padding: 16,
position: 'relative',
top: -20,
borderRadius: 10,
marginBottom: 23,
},
icon: { fontSize: 26, marginRight: 12, backgroundColor: 'rgba(255, 58, 58, 0.26)', padding: 10, borderRadius: 8, color: '#ff4b57', },
cardTitle: { color: 'white', fontSize: 16, fontWeight: 'bold' },
cardSubtitle: { color: '#bfcbd6', fontSize: 12 },
button: {
backgroundColor: '#ff4b57',
padding: 15,
borderRadius: 20,
alignItems: 'center',
marginTop: 20,
},
buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});