import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useRef, useState } from "react";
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
import * as Progress from "react-native-progress";
import { SafeAreaView } from "react-native-safe-area-context";
import { getForecast, getLocations } from "../api/weather";
import { weatherImages } from "../constants/theme";
import { getData, storeData } from "../utils/asyncStorage";

export default function HomeScreen() {
  const [showSearch, toggleSearch] = useState(false);
  const [searchText, setSearchText] = useState("");
  const searchOpacity = useRef(new Animated.Value(0)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [locations, setLocations] = useState([]);
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Single debounced search handler — no lodash needed
  const handleSearch = useCallback((value: string) => {
    setSearchText(value);
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    searchTimeoutRef.current = setTimeout(() => {
      if (value.length > 2) {
        getLocations({ city: value }).then((data) => {
          if (data) setLocations(data.slice(0, 3)); // ← inside .then, capped at 3
        });
      }
    }, 500);
  }, []);

  useEffect(() => {
    fetchMyWeatherData();
  }, []);

  const fetchMyWeatherData = async () => {
    let myCity = await getData("city");
    let cityName = "Manila";
    if (myCity) cityName = myCity;

    getForecast({
      city: cityName,
      days: "7",
    }).then((data) => {
      setWeather(data);
      setLoading(false);
    });
  };

  // Cleanup debounce timer on unmount
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  const handleLocations = (loc: any) => {
    // console.log("location: ", loc);
    setSearchText("");
    toggleSearch(false);
    setLocations([]);
    setLoading(true);
    getForecast({
      city: loc.name,
      days: 7,
    }).then((data) => {
      setLoading(false);
      setWeather(data);
      storeData("city", loc.name);
    });
  };
  // Animate search bar in/out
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

  // Clear search text when search bar is closed
  useEffect(() => {
    if (!showSearch) {
      setSearchText("");
      setLocations([]);
    }
  }, [showSearch]);

  const { current, location } = weather || {};

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Image
        source={require("../assets/images/bg-3.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
        blurRadius={300}
      />
      {loading ? (
        <View
          style={[
            {
              flex: 1,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            },
          ]}
        >
          <Progress.CircleSnail thickness={10} size={150} color={["white"]} />
        </View>
      ) : (
        <SafeAreaView style={styles.content}>
          {/* Search Bar */}
          <View style={styles.searchWrapper}>
            <View
              style={[styles.searchRow, showSearch && styles.searchRowActive]}
            >
              <Animated.View
                style={[
                  styles.searchInputContainer,
                  { opacity: searchOpacity },
                ]}
                pointerEvents={showSearch ? "auto" : "none"}
              >
                <TextInput
                  onChangeText={handleSearch}
                  placeholder={showSearch ? "Search for a city" : ""}
                  placeholderTextColor="grey"
                  style={styles.searchInput}
                  editable={showSearch}
                  value={searchText}
                />
              </Animated.View>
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
                {locations.map((loc: any, index) => (
                  <TouchableOpacity
                    onPress={() => handleLocations(loc)}
                    key={index}
                    style={[
                      styles.locationButton,
                      index === locations.length - 1 && {
                        borderBottomWidth: 0,
                      },
                    ]}
                  >
                    <Ionicons
                      name="location-outline"
                      size={18}
                      color="#ffffff"
                      style={styles.locationIcon}
                    />
                    <Text style={styles.locationText}>
                      {loc.name},{" "}
                      <Text style={{ color: "grey" }}>{loc.country}</Text>
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : null}
          </View>

          {/* Main Forecast Section */}
          <View style={styles.forecastMain}>
            {/* Location */}
            <Text style={styles.locationTitle}>
              {location?.name},
              <Text style={styles.locationSubtitle}>
                {" " + location?.country}
              </Text>
            </Text>

            {/* Weather Icon */}
            <View style={styles.weatherIconWrapper}>
              <Image
                source={
                  weatherImages[
                    (current?.condition?.text ??
                      "other") as keyof typeof weatherImages
                  ]
                }
                // source={{ uri: 'https:' + current?.condition?.icon }}
                // source={require("../assets/images/day-with-rain.png")}
                style={styles.weatherIcon}
              />
            </View>

            {/* Temperature & Condition */}
            <View style={styles.tempWrapper}>
              <Text style={styles.temperature}>{current?.temp_c}°C</Text>
              <Text style={styles.condition}>{current?.condition?.text}</Text>
            </View>

            {/* Stats Row */}
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Ionicons name="cloud-outline" size={18} color="#fff" />
                <Text style={styles.statText}>{current?.wind_kph} km/h</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="water-outline" size={18} color="#fff" />
                <Text style={styles.statText}>{current?.humidity}%</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="sunny-outline" size={18} color="#fff" />
                <Text style={styles.statText}>{weather?.forecast?.forecastday[0]?.astro?.sunrise}</Text>
              </View>
            </View>
          </View>

          {/* 7-Day Forecast */}
          <View style={styles.dailyForecastWrapper}>
            <View style={styles.dailyForecastHeader}>
              <Ionicons name="calendar-outline" size={22} color="#fff" />
              <Text style={styles.dailyForecastTitle}>Daily Forecast</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.forecastScrollContent}
            >
              {weather?.forecast?.forecastday?.map(
                (item: any, index: number) => (
                  <View key={index} style={styles.forecastItem}>
                    <Image
                      source={
                        weatherImages[item?.day?.condition?.text] ||
                        weatherImages["other"]
                      }
                      style={styles.forecastIcon}
                    />
                    <Text style={styles.forecastDay}>
                      {new Date(item.date).toLocaleDateString("en-US", {
                        weekday: "long",
                      })}
                    </Text>
                    <Text style={styles.forecastTemp}>
                      {Math.round(item?.day?.avgtemp_c)}°
                    </Text>
                  </View>
                ),
              )}
            </ScrollView>
          </View>
        </SafeAreaView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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

  // Search
  searchWrapper: {
    marginHorizontal: 16,
    position: "relative",
    zIndex: 50,
  },
  searchRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    borderRadius: 20,
    backgroundColor: "transparent",
  },
  searchRowActive: {
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  searchInputContainer: {
    flex: 1,
  },
  searchInput: {
    flex: 1,
    color: "#fff",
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
  searchDropdown: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    borderRadius: 20,
    backgroundColor: "rgba(64, 64, 64, 1)",
    overflow: "hidden",
    zIndex: 100,
  },
  locationButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(255,255,255,0.15)",
  },
  locationIcon: {
    marginRight: 12,
  },
  locationText: {
    color: "#ffffff",
    fontSize: 18,
    marginLeft: 2,
  },

  // Main forecast
  forecastMain: {
    marginHorizontal: 16,
    flex: 1,
    justifyContent: "space-around",
    marginBottom: 32,
  },
  locationTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  locationSubtitle: {
    fontSize: 18,
    fontWeight: "400",
    color: "grey",
  },
  weatherIconWrapper: {
    flexDirection: "row",
    justifyContent: "center",
  },
  weatherIcon: {
    width: 250,
    height: 250,
  },
  tempWrapper: {
    flexDirection: "column",
    gap: 8,
  },
  temperature: {
    textAlign: "center",
    color: "#fff",
    fontSize: 64,
    fontWeight: "bold",
  },
  condition: {
    textAlign: "center",
    color: "#fff",
    fontSize: 30,
    letterSpacing: 1,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 32,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 20,
  },

  // Daily forecast strip
  dailyForecastWrapper: {
    marginBottom: 8,
  },
  dailyForecastHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    gap: 8,
  },
  dailyForecastTitle: {
    color: "#fff",
    fontSize: 16,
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
});
