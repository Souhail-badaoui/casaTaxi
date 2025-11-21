import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import * as Location from "expo-location";
import * as ImagePicker from "expo-image-picker";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function PermissionsScreen() {
  const router = useRouter();

  const [locationStatus, setLocationStatus] = useState(null);
  const [cameraStatus, setCameraStatus] = useState(null);

  useEffect(() => {
    (async () => {
      try{
      const loc = await Location.getForegroundPermissionsAsync();
      const cam = await ImagePicker.getCameraPermissionsAsync();

      setLocationStatus(loc.status);
      setCameraStatus(cam.status);
      }catch(err){
        console.log("error permission", err)
      }
    })();
  }, []);

  const askPermissions = async () => {
    
    await Location.enableNetworkProviderAsync().catch(() => {});

  
    const {
      status: locStatus,
      canAskAgain: locAgain,
    } = await Location.requestForegroundPermissionsAsync();

    const {
      status: camStatus,
      canAskAgain: camAgain,
    } = await ImagePicker.requestCameraPermissionsAsync();

    setLocationStatus(locStatus);
    setCameraStatus(camStatus);

    if (locStatus === "granted" && camStatus === "granted") {
      router.push("/page2");
    }
  };

  const skip = ()=>{
    if (locationStatus==="granted" && cameraStatus==="granted"){
      router.push("/page2");
    }
    else {
      alert("activer GPS");
    }
  }


  return (
    <View style={styles.container}>
   
      <View style={styles.bigIconContainer}>
        <MaterialCommunityIcons
          name="map-marker-radius"
          size={70}
          color="#ff4d5a"
        />
      </View>

      <Text style={styles.title}>Autorisation Requise</Text>

      <Text style={styles.subtitle}>
        Pour vous trouver un taxi, nous avons besoin d'accéder à votre
        position.
      </Text>


      <View style={styles.list}>
        <View style={styles.item}>
          <View style={styles.iconBox}>
            <MaterialCommunityIcons
              name="navigation-outline"
              color="#ff4d5a"
              size={30}
            />
          </View>

          <View>
            <Text style={styles.itemTitle}>Localisation précise</Text>
            <Text style={styles.itemText}>
              Permet aux chauffeurs de vous retrouver facilement.
            </Text>
          </View>
        </View>

        <View style={styles.item}>
          <View style={styles.iconBox}>
            <MaterialCommunityIcons name="camera-outline" color="#ff4d5a" size={30} />
          </View>

          <View>
            <Text style={styles.itemTitle}>Camera</Text>
            <Text style={styles.itemText}>
              Utilisée pour prendre des photos si nécessaire.
            </Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={askPermissions} >
        <Text style={styles.buttonText}>Activer les permissions</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.skipBtn} onPress={skip} >
        <Text style={styles.later}>Plus tard</Text>
      </TouchableOpacity>
    </View>
  );

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#061421",
    paddingHorizontal: 25,
    justifyContent: "center",
  },

  bigIconContainer: {
    alignSelf: "center",
    marginBottom: 30,
    backgroundColor: "rgba(255, 77, 90, 0.1)",
    padding: 30,
    borderRadius: 100,
  },

  title: {
    textAlign: "center",
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",
    color: "#cfcfcf",
    fontSize: 16,
    marginBottom: 35,
  },

  list: {
    marginBottom: 40,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  iconBox: {
    width: 60,
    height: 60,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
  },

  itemTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  itemText: {
    color: "#bfbfbf",
    maxWidth: "80%",
  },

  button: {
    backgroundColor: "#e63946",
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 25,
    elevation: 8,
    shadowColor: "#e63946",
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  later: {
    textAlign: "center",
    color: "#cfcfcf",
    fontSize: 16,
  },
});
