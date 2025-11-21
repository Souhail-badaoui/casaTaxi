import { router } from "expo-router";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useTaxiStore } from "../store/useStore";

export default function DriverScreen() {

  const { start, destination, duration, price } = useTaxiStore();

  return (
    <View style={styles.container}>

      <View style={styles.driverCard}>
        <Image
          source={require("../assets/profile.jpeg")}
          style={styles.driverImg}
        />

        <View style={{ flex: 1 }}>
          <Text style={styles.driverName}>Youssef A.</Text>
          <Text style={styles.rating}>4.8 ★</Text>
        </View>

        <Text style={styles.taxiNumber}>Taxi N° 1234</Text>
      </View>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: start.latitude,
          longitude: start.longitude,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        }}
      >
        <Marker coordinate={start} title="Départ" />
        <Marker coordinate={destination} title="Arrivée" />
      </MapView>

      <View style={styles.priceBox}>
        <View style={styles.smallCard}>
          <Text style={styles.smlTitle}>Tarif (MAD)</Text>
          <Text style={styles.smlValue}>{price}</Text>
        </View>

        <View style={styles.smallCard}>
          <Text style={styles.smlTitle}>Durée</Text>
          <Text style={styles.smlValue}>{duration} min</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.cancelBtn}
        onPress={() => router.push("/home")}
      >
        <Text style={styles.cancelText}>Annuler la course</Text>
      </TouchableOpacity>

    </View>
  );
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop:33,
    backgroundColor: "#000",
  },
  map: {
    width: "100%",
    height: "55%",
    
  },

  driverCard: {
    backgroundColor: "#0f1a21",
    margin: 20,
    padding: 15,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  driverImg: {
    width: 55,
    height: 55,
    borderRadius: 30,
  },

  driverName: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },

  rating: {
    color: "#ddd",
    fontSize: 14,
    marginTop: 2,
  },

  taxiNumber: {
    color: "white",
    fontSize: 15,
    fontWeight: "600",
  },

  map: {
    width: "100%",
    height: "55%",
    opacity: 0.35,
  },

  priceBox: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: -50,
    paddingHorizontal: 10,
  },

  smallCard: {
    backgroundColor: "rgba(0,0,0,0.7)",
    width: "45%",
    padding: 18,
    borderRadius: 20,
    alignItems: "flex-start",
  },

  smlTitle: {
    color: "#bbb",
    fontSize: 14,
  },

  smlValue: {
    color: "white",
    fontSize: 28,
    fontWeight: "800",
  },
  cancelBtn: {
    backgroundColor: "#ef233c",
    marginTop: 30,
    width: "90%",
    alignSelf: "center",
    paddingVertical: 16,
    borderRadius: 15,
  },

  cancelText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
});
