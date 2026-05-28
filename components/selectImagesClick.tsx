import { Video } from "expo-av";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  image: string;
  id: number;
  isSelected: boolean;
  order: number;
  selectMode: boolean;
  onToggle: () => void;
  onLongPress: () => void;
}

export default function SelectableImageItem({
  image,
  isSelected,
  order,
  selectMode,
  onToggle,
  onLongPress,
}: Props) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

   const isVideo = image.match(/\.(mp4|mov|m3u8)$/i); // Kiểm tra xem có phải là video không
  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isSelected ? 0.95 : 1,
      useNativeDriver: true,
    }).start();
  }, [isSelected]);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={selectMode ? onToggle : undefined}
      onLongPress={onLongPress}
    >
      <Animated.View
        style={[
          styles.box,
          { transform: [{ scale: scaleAnim }] },
          isSelected && styles.selected,
        ]}
      >
        {isVideo ? (
          <Video
            source={{ uri: image }}
            style={styles.media}
            resizeMode="cover"
            paused
            muted
          />
        ) : (
          <Image source={{ uri: image }} style={styles.media} />
        )}

        {/* icon video */}
        {isVideo && (
          <View style={styles.videoIcon}>
            <Text style={{ color: "#fff", fontSize: 12 }}>▶</Text>
          </View>
        )}

        {selectMode && (
          <View style={styles.checkWrapper}>
            {isSelected ? (
              <View style={styles.orderCircle}>
                <Text style={styles.orderText}>{order}</Text>
              </View>
            ) : (
              <View style={styles.emptyCircle} />
            )}
          </View>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  box: {
    width: 110,
    height: 110,
    borderRadius: 14,
    overflow: "hidden",
  },
  media: {
    width: "100%",
    height: "100%",
  },
  selected: {
    borderWidth: 3,
    borderColor: "#22C55E",
  },
  checkWrapper: {
    position: "absolute",
    top: 8,
    right: 8,
  },
  emptyCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#fff",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  orderCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#22C55E",
    justifyContent: "center",
    alignItems: "center",
  },
  orderText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },
  videoIcon: {
    position: "absolute",
    bottom: 6,
    left: 6,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
