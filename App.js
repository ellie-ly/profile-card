import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const hobbies = ["Reading", "Gaming", "Basketball", "Cooking"];

export default function App() {
  return (
    // Step 7: SafeAreaView keeps content away from the notch / status bar
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER: local image, name, course */}
      <View style={styles.header}>
        <Image
          source={require("./assets/profile.png")}
          style={styles.profileImage}
        />
        <Text style={styles.name}>Ira Rojas</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* BODY: ScrollView so long content can scroll */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.paragraph}>
          Hi! I am a second-year IT student who loves building mobile apps and
          learning new tools. I enjoy solving problems, working with teammates,
          and turning ideas into working projects.
        </Text>
        <Text style={styles.paragraph}>
          This semester I am learning React Native and Expo. I like how one
          codebase can run on both Android and iOS, and how quickly I can see my
          changes on my phone while I code.
        </Text>
        <Text style={styles.paragraph}>
          In the future, I want to build apps that help students and small
          businesses in my community. I am also interested in databases, web
          development, and cloud computing.
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>
        <View style={styles.hobbyContainer}>
          {hobbies.map((hobby) => (
            <View key={hobby} style={styles.hobbyChip}>
              <Text style={styles.hobbyText}>{hobby}</Text>
            </View>
          ))}
        </View>

        {/* Online image (needs explicit width and height) */}
        <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
        <Image
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          style={styles.onlineImage}
        />
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Ira Rojas</Text>
      </View>
    </SafeAreaView>
  );
}

// All styles live in StyleSheet.create()
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E6FEB", // main blue (also colors the safe area)
  },
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    backgroundColor: "#1E6FEB",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50, // half of width/height = circle
    borderWidth: 3,
    borderColor: "#FFFFFF",
    marginBottom: 12,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  course: {
    fontSize: 14,
    color: "#DCE9FF",
    marginTop: 4,
  },
  body: {
    flex: 1, // body takes all space between header and footer
    backgroundColor: "#FFFFFF",
  },
  bodyContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E6FEB",
    marginTop: 14,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 21,
    marginBottom: 8,
  },
  hobbyContainer: {
    flexDirection: "row", // chips sit side by side
    flexWrap: "wrap", // and wrap to the next line if needed
  },
  hobbyChip: {
    backgroundColor: "#EAF2FF",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  hobbyText: {
    fontSize: 14,
    color: "#1E6FEB",
  },
  onlineImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#DCE9FF",
    marginBottom: 20,
  },
  footer: {
    padding: 14,
    alignItems: "center",
    backgroundColor: "#1E6FEB",
  },
  footerText: {
    fontSize: 12,
    color: "#FFFFFF",
  },
});