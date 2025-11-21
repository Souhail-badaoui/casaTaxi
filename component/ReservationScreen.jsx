import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useTaxiStore } from "../store/useStore";
import { CASA_PLACES } from "../utils/data";
import { getDistance } from "geolib";
import { router } from "expo-router";

export default function TaxiScreen() {
  const {
    start,
    destination,
    distance,
    duration,
    price,
    setStart,
    setDestination,
    setResults,
    mode
  } = useTaxiStore();

  function calculate() {
    if (!start || !destination) return;

    const distMeters = getDistance(
      { latitude: start.latitude, longitude: start.longitude },
      { latitude: destination.latitude, longitude: destination.longitude }
    );

    const distKm = (distMeters / 1000).toFixed(2);
    const timeMin = Math.round(distKm * 2);

    const BASE = mode === "night" ? 10 : 7;
    const PRICE_PER_KM = mode === "night" ? 5 : 3.5;

    const estimatedPrice = Math.round(BASE + distKm * PRICE_PER_KM);

    setResults(distKm, timeMin, estimatedPrice);
  }

  return (
    <View style={styles.bottomSheet}>
      
      <Text style={styles.header}>Réserver un Taxi</Text>

      <Picker
        selectedValue={start}
        onValueChange={(item) => {
          setStart(item);
          calculate();
        }}
        style={styles.picker}
      >
        <Picker.Item label="Choisir un quartier..." value={null} />
        {CASA_PLACES.map((p, i) => (
          <Picker.Item key={i} label={p.name} value={p} />
        ))}
      </Picker>

      <Picker
        selectedValue={destination}
        onValueChange={(item) => {
          setDestination(item);
          calculate();
        }}
        style={styles.picker}
      >
        <Picker.Item label="Choisir une destination..." value={null} />
        {CASA_PLACES.map((p, i) => (
          <Picker.Item key={i} label={p.name} value={p} />
        ))}
      </Picker>

      {distance > 0 && (
        <>
          <Text style={styles.info}>Distance: {distance} km</Text>
          <Text style={styles.info}>Temps: {duration} min</Text>
          <Text style={styles.price}>{price} MAD</Text>
        </>
      )}

      <TouchableOpacity style={styles.btn} onPress={() => router.push("/driver")}>
        <Text style={styles.btnTxt}>Confirmer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomSheet: { padding: 20, backgroundColor: "#111", flex: 1 },
  header: { color: "white", fontSize: 20, marginBottom: 15 },
  picker: { backgroundColor: "#1c1c1c", color: "white", marginBottom: 15 },
  info: { color: "#ccc", marginTop: 10 },
  price: { color: "white", fontSize: 22, marginTop: 10 },
  btn: { backgroundColor: "#ff4747", padding: 12, borderRadius: 10, marginTop: 20 },
  btnTxt: { color: "white", fontWeight: "bold", textAlign: "center" },
});
