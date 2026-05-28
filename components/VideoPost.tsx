import { Video } from "expo-av";
import React from "react";
import { StyleSheet } from "react-native";

export default function VideoPost({ uri }: { uri: string }) {
  return (
    <Video
      source={{ uri }}
      style={styles.video}
      useNativeControls
      resizeMode="cover"
    />
  );
}

const styles = StyleSheet.create({
  video: {
    width: "100%",
    height: 240,
    borderRadius: 12,
    marginTop: 10,
  },
});
