import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../constants/theme";

export default function HomeScreen() {
  const [showSearch, toggleSearch] = useState(false);
  const searchOpacity = useRef(new Animated.Value(0)).current;
  const bgBlur = useRef(new Animated.Value(300)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const [locations, setLocations] = useState([1, 2, 3]);
  const forecastDays = [
    {
      day: "Monday",
      temp: "13°",
      icon: require("../assets/images/day-with-rain.png"),
    },
    {
      day: "Tuesday",
      temp: "15°",
      icon: require("../assets/images/day-with-rain.png"),
    },
    {
      day: "Wednesday",
      temp: "18°",
      icon: require("../assets/images/day-with-rain.png"),
    },
    {
      day: "Thursday",
      temp: "18°",
      icon: require("../assets/images/day-with-rain.png"),
    },
    {
      day: "Friday",
      temp: "18°",
      icon: require("../assets/images/day-with-rain.png"),
    },
    {
      day: "Saturday",
      temp: "18°",
      icon: require("../assets/images/day-with-rain.png"),
    },
    {
      day: "Sunday",
      temp: "18°",
      icon: require("../assets/images/day-with-rain.png"),
    },
  ];

  const handleLocations = (loc: number) => {
    console.log("location: ", loc);
    toggleSearch(false);
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(searchOpacity, {
        toValue: showSearch ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(overlayOpacity, {
        toValue: showSearch ? 0.4 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [showSearch, searchOpacity, overlayOpacity]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Image
        source={require("../assets/images/bg-3.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
        blurRadius={300}
      />
      <SafeAreaView style={styles.content}>
        <View
          style={{
            marginHorizontal: 16,
            position: "relative",
            zIndex: 50,
          }}
        >
          {/* Seach bar */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              alignItems: "center",
              borderRadius: 20,
              backgroundColor: showSearch
                ? "rgba(255,255,255, 0.2)"
                : "transparent",
            }}
          >
            <Animated.View
              style={[styles.searchInputContainer, { opacity: searchOpacity }]}
            >
              <TextInput
                placeholder="Search for a city"
                placeholderTextColor="grey"
                style={styles.searchInput}
                editable={showSearch}
              />
            </Animated.View>
            {/* Search Icon */}
            <TouchableOpacity
              style={styles.searchButton}
              onPress={() => toggleSearch(!showSearch)}
            >
              <Ionicons name="search" size={18} color="grey" />
            </TouchableOpacity>
          </View>
          {/* Search Dropdown */}
          {locations.length > 0 && showSearch ? (
            <View style={styles.searchDropdown}>
              {locations.map((loc, index) => (
                <TouchableOpacity
                  onPress={() => handleLocations(loc)}
                  key={index}
                  style={styles.locationButton}
                >
                  <Ionicons
                    name="location-outline"
                    size={18}
                    color="#ffffff"
                    style={styles.locationIcon}
                  />
                  <Text style={styles.locationText}>Philippines</Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : null}
        </View>

        {/* Forecast Secttion */}

        <View
          style={{
            marginHorizontal: 16,
            flex: 1,
            justifyContent: "space-around",
            marginBottom: 32,
          }}
        >
          {/* location */}
          <Text
            style={{
              color: "#fff",
              fontSize: 24,
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            Malolos,
            <Text
              style={{ fontSize: 18, fontWeight: "semibold", color: "grey" }}
            >
              Philippines
            </Text>
          </Text>
          {/* Weather Icon */}
          <View style={{ flexDirection: "row", justifyContent: "center" }}>
            <Image
              source={require("../assets/images/day-with-rain.png")}
              style={{ width: 250, height: 250 }}
            />
          </View>
          {/* Deg Cel */}
          <View style={{ flexDirection: "column", gap: 8 }}>
            <Text
              style={{
                textAlign: "center",
                color: "#fff",
                fontSize: 64,
                fontWeight: "bold",
              }}
            >
              25°C
            </Text>
            <Text
              style={{
                textAlign: "center",
                color: "#fff",
                fontSize: 30,
                letterSpacing: 1,
              }}
            >
              Partly rainy
            </Text>
          </View>
          {/* other stats */}

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginHorizontal: 32,
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <Ionicons name="cloud-outline" size={18} color="#fff" />
              <Text style={{ color: "#fff", fontWeight: "600", fontSize: 20 }}>
                22km
              </Text>
            </View>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <Ionicons name="water-outline" size={18} color="#fff" />
              <Text style={{ color: "#fff", fontWeight: "600", fontSize: 20 }}>
                23%
              </Text>
            </View>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <Ionicons name="sunny-outline" size={18} color="#fff" />
              <Text style={{ color: "#fff", fontWeight: "600", fontSize: 20 }}>
                6:05 AM
              </Text>
            </View>
          </View>
        </View>
        {/* forecast for the new 7 days */}
        <View style={{ marginBottom: 8 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginHorizontal: 20,
              gap: 8,
            }}
          >
            <Ionicons name="calendar-outline" size={22} color="#fff" />
            <Text style={{ color: "#fff", fontSize: 16 }}>Daily Forecast</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.forecastScrollContent}
          >
            {forecastDays.map((forecast) => (
              <View key={forecast.day} style={styles.forecastItem}>
                <Image source={forecast.icon} style={styles.forecastIcon} />
                <Text style={styles.forecastDay}>{forecast.day}</Text>
                <Text style={styles.forecastTemp}>{forecast.temp}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    backgroundColor: "#000",
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  content: {
    flex: 1,
  },
  searchInput: {
    flex: 1,
    color: Colors.light.text,
    paddingLeft: 20,
    height: 55,
  },
  searchButton: {
    marginRight: 4,
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  searchInputContainer: {
    flex: 1,
  },
  searchDropdown: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    borderRadius: 20,
    backgroundColor: "#1a1a1a",
    overflow: "hidden",
    zIndex: 100,
  },
  locationButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(0,0,0,0.2)",
  },
  locationIcon: {
    marginRight: 12,
  },
  locationText: {
    color: "#ffffff",
    fontSize: 18,
    marginLeft: 2,
  },
  forecastScrollContent: {
    paddingLeft: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },
  forecastItem: {
    width: 96,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginRight: 16,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  forecastIcon: {
    width: 44,
    height: 44,
    marginBottom: 10,
    resizeMode: "contain",
  },
  forecastDay: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 6,
  },
  forecastTemp: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  overlay: {
    position: "absolute",
    top: 80,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 35,
  },
});
