import { StatusBar } from 'expo-status-bar'
import { StyleSheet, Text, View, TextInput, Button, ActivityIndicator } from 'react-native'
import { useState } from 'react'

const API_KEY: string = ""

interface WeatherData {
  name: string
  main: {
    temp: number
    humidity: number
  };
  weather: {
    description: string
  }[];
  wind: {
    speed: number
  };
}

export default function App() {
  const [city, setCity] = useState<string>("")
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>("")

  const fetchWeather = async (): Promise<void> => {
    if (!city) return;
  
    setLoading(true)
    setError("")
    setWeather(null)

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      )

      if (!res.ok) throw new Error("kaupunkia ei löydy")

      const data: WeatherData = await res.json()
      setWeather(data)
    } catch (error: any) {
      setError(error.message)
    }
    setLoading(false)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sääsovellus</Text>

      <TextInput
        placeholder="Syötä kaupunki"
        style={styles.input}
        value={city}
        onChangeText={setCity}
      />

      <Button title="Hae sää" onPress={fetchWeather} />

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {weather && (
        <View style={styles.result}>
          <Text style={styles.city}>{weather.name}</Text>
          <Text style={styles.temp}>{Math.round(weather.main.temp)} °C</Text>
          <Text>{weather.weather[0].description}</Text>
          <Text>Tuuli: {weather.wind.speed} m/s</Text>
          <Text>Kosteus: {weather.main.humidity}%</Text>
        </View>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3f2fd',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    marginBottom: 15,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  result: {
    marginTop: 20,
    alignItems: 'center',
  },
  city: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  temp: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  error: {
    marginTop: 10,
    color: 'red',
  },
});