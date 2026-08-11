import React, { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

// A reasonably thorough list of valid CSS/React Native color names.
// Hex codes are checked separately with a regex, so they don't need to be listed here.
const VALID_COLOR_NAMES = new Set([
  "red",
  "blue",
  "green",
  "yellow",
  "orange",
  "purple",
  "pink",
  "black",
  "white",
  "gray",
  "grey",
  "brown",
  "cyan",
  "magenta",
  "lime",
  "navy",
  "teal",
  "maroon",
  "olive",
  "silver",
  "gold",
  "indigo",
  "violet",
  "coral",
  "salmon",
  "turquoise",
  "tan",
  "beige",
  "crimson",
  "lavender",
]);

function isValidColor(input) {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return false;

  // Hex format: #rgb, #rgba, #rrggbb, or #rrggbbaa
  const hexPattern = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/;
  if (hexPattern.test(trimmed)) return true;

  return VALID_COLOR_NAMES.has(trimmed);
}

export default function App() {
  const [inputText, setInputText] = useState("");
  const [backgroundColor, setBackgroundColor] = useState("white");

  function handlePress() {
    if (isValidColor(inputText)) {
      setBackgroundColor(inputText.trim());
    } else {
      setBackgroundColor("white");
    }
  }

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.label}>Enter a color:</Text>
      <TextInput
        style={styles.input}
        placeholder='e.g. "red" or "#00ff00"'
        value={inputText}
        onChangeText={setInputText}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <Button title="Change Background" onPress={handlePress} />
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    width: "80%",
    marginBottom: 16,
    backgroundColor: "#fff",
  },
};
