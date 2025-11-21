import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useTaxiStore } from "../store/useStore";

export default function Home() {
  const router = useRouter();
  const { mode, setMode } = useTaxiStore();

  const nightStyle = [
    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#dbdbdbff" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
  ];

  const dayStyle = [];

  const taxis = [
    { id: 1, latitude: 33.5731, longitude: -7.5898 },
    { id: 2, latitude: 33.571, longitude: -7.584 },
    { id: 3, latitude: 33.5755, longitude: -7.592 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.switchBox}>
        <TouchableOpacity
          style={[styles.switchBtn, mode === "day" && styles.switchOn]}
          onPress={() => setMode("day")}
        >
          <Text style={mode === "day" ? styles.textOn : styles.textOff}>Jour</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.switchBtn, mode === "night" && styles.switchOn]}
          onPress={() => setMode("night")}
        >
          <Text style={mode === "night" ? styles.textOn : styles.textOff}>Nuit</Text>
        </TouchableOpacity>
      </View>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 33.5731,
          longitude: -7.5898,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        customMapStyle={mode === "night" ? nightStyle : dayStyle}
      >
        {taxis.map((t) => (
          <Marker
            key={t.id}
            coordinate={{ latitude: t.latitude, longitude: t.longitude }}
            title={`Taxi ${t.id}`}
            description="Disponible"
          />
        ))}
      </MapView>

      <View style={styles.form}>
        <TouchableOpacity style={styles.button} onPress={() => router.push("/reservation")}>
          <Text style={styles.buttonText}>Réserver un Taxi</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1d2c3a" },

  switchBox: {
    flexDirection: "row",
    alignSelf: "flex-end",
    marginTop: 20,
    marginRight: 20,
    backgroundColor: "#111",
    padding: 4,
    borderRadius: 30,
    zIndex: 100,
  },
  switchBtn: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 30 },
  switchOn: { backgroundColor: "#ef233c" },
  textOn: { color: "white", fontWeight: "700" },
  textOff: { color: "#aaa" },

  map: {
    flex: 1,
    margin: 10,
    borderRadius: 15,
  },

  form: {
    position: "absolute",
    bottom: 90,
    width: "90%",
    alignSelf: "center",
    backgroundColor: "#111",
    padding: 15,
    borderRadius: 15,
  },

  button: { backgroundColor: "#ef233c", paddingVertical: 12, borderRadius: 10 },
  buttonText: { color: "white", textAlign: "center", fontWeight: "700" },
});
