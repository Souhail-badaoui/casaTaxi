import { View, Text, StyleSheet,ImageBackground, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Welcome() {
    const router = useRouter();
  return (
    
    <ImageBackground
      source={require("../assets/images.webp")}
      style={styles.bg}
      imageStyle={{ opacity: 0.025 }}
    >
      <View style={{ position: "absolute", top: 90,  right:20 , left:10, alignItems: "center",justifyContent:"center", flexDirection:"row", gap:10,
      }}>
          <MaterialCommunityIcons name="taxi" size={30} color="#ff4d4d" />
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "600" }}>Petit Taxi Casablanca</Text>
      

      </View>
      <View style={styles.container}>
        
        <Text style={styles.title}>
          L'Expérience Authentique du{" "}
          <Text style={styles.red}>Petit Taxi</Text>
        </Text>

        <Text style={styles.subtitle}>
          Plongez dans une simulation de réservation de taxi réaliste au cœur de Casablanca.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/permission")}
        >
          <Text style={styles.buttonText}>Commencer</Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
    backgroundColor: "#061421",
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 42,
    fontWeight: "700",
    color: "#fff",
    marginTop: 55,
    textAlign: "center",
  },
  red: {
    color: "#ff4d5a",
  },
  subtitle: {
    fontSize: 15,
    color: "#d1d1d1",
    lineHeight: 22,
    marginBottom: 60,
    position: "relative",
    top: 40,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#e63946",
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
    elevation: 8,
    position: "relative",
    top: 40,
    shadowColor: "#e63946",
    shadowOpacity: 0.6,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    marginTop: 40,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
