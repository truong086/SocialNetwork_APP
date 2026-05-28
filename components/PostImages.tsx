import { Video } from "expo-av";
import React, { useState } from "react";
import {
  FlatList, Image, Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import ImageViewing from "react-native-image-viewing";
// import Video from "react-native-video";
interface Props { images: string[]; }
export default function PostImages({ images }: Props) {
  const [imageViewerVisible, setImageViewerVisible] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentVideo, setCurrentVideo] = useState<string | null>(null);

  const displayItems = images.slice(0, 4);
  const extraCount = images.length - 4;
  const isVideo = (url: string) =>
  url.match(/\.(mp4|mov|m3u8)$/i);

  const imageList = images.filter(m => !isVideo(m));
  return (
    <View style={{ margin: 10 }}>
      <FlatList
        data={displayItems}
        horizontal
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={({ item, index }) => {
          const video = isVideo(item);

          return (
            <TouchableOpacity
              onPress={() => {
                if (video) {
                  setCurrentVideo(item);
                  setVideoVisible(true);
                } else {
                  setCurrentIndex(imageList.indexOf(item));
                  setImageViewerVisible(true);
                }
              }}
            >
              <View>
                {/* {displayItems.length === 1 ? (
                  video ? (
                    <View style={{ position: "relative" }}>
                      <Video
                        source={{ uri: item }}
                        style={styles.fullItem}
                        resizeMode="cover"
                        shouldPlay={false}
                        isMuted
                      />
                      <View style={styles.playIcon}>
                        <Text style={styles.playText}>▶</Text>
                      </View>
                    </View>
                  ) : (
                    <Image source={{ uri: item }} style={styles.fullItem} />
                  )
                ) : (
                  video ? (
                    <View style={{ position: "relative" }}>
                      <Video
                        source={{ uri: item }}
                        style={styles.image}
                        resizeMode="cover"
                        shouldPlay={false}
                        isMuted
                      />
                      <View style={styles.playIcon}>
                        <Text style={styles.playText}>▶</Text>
                      </View>
                    </View>
                  ) : (
                    <Image source={{ uri: item }} style={styles.image} />
                  )
                )} */}
                
                {displayItems.length === 1 && (
                  <>
                  {video ? (
                    <View style={{ position: "relative" }}>
                      <Video
                        source={{ uri: item }}
                        style={styles.fullItem}
                        resizeMode="cover"
                        shouldPlay={false}
                        isMuted
                      />
                      <View style={styles.playIcon}>
                        <Text style={styles.playText}>▶</Text>
                      </View>
                    </View>
                  ) : (
                    <Image source={{ uri: item }} style={styles.fullItem} />
                  )}
                  </>
                  
                )}

                {displayItems.length === 2 && (
                  video ? (
                    <View style={{ position: "relative" }}>
                      <Video
                        source={{ uri: item }}
                        style={styles.twoColumn}
                        resizeMode="cover"
                        shouldPlay={false}
                        isMuted
                      />
                      <View style={styles.playIcon}>
                        <Text style={styles.playText}>▶</Text>
                      </View>
                    </View>
                  ) : (
                    <Image source={{ uri: item }} style={styles.twoColumn} />
                  )
                )}

                {displayItems.length > 2 && (
                  video ? (
                    <View style={{ position: "relative" }}>
                      <Video
                        source={{ uri: item }}
                        style={styles.image}
                        resizeMode="cover"
                        shouldPlay={false}
                        isMuted
                      />
                      <View style={styles.playIcon}>
                        <Text style={styles.playText}>▶</Text>
                      </View>
                    </View>
                  ) : (
                    <Image source={{ uri: item }} style={styles.image} />
                  )
                )}

                

                {index === 3 && extraCount > 0 && (
                  <View style={styles.overlay}>
                    <Text style={styles.overlayText}>+{extraCount}</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
        showsHorizontalScrollIndicator={false}
      />

      {/* IMAGE VIEWER */}
      <ImageViewing
        images={imageList.map(uri => ({ uri }))}
        imageIndex={currentIndex}
        visible={imageViewerVisible}
        onRequestClose={() => setImageViewerVisible(false)}
      />

      {/* VIDEO MODAL */}
      <Modal visible={videoVisible} transparent animationType="fade">
  <View style={styles.videoModal}>
    <Video
      source={{ uri: currentVideo ?? "" }}
      style={styles.fullVideo}
      resizeMode="contain"
      shouldPlay   // ✅ BẮT BUỘC
      useNativeControls
    />

    <TouchableOpacity
      style={styles.closeBtn}
      onPress={() => setVideoVisible(false)}
    >
      <Text style={{ color: "#fff" }}>Đóng</Text>
    </TouchableOpacity>
  </View>
</Modal>
    </View>
  );
}


const styles = StyleSheet.create({
  fullItem: {
  width: 360,
  height: 280,
  borderRadius: 12,
  marginBottom: 8,
},

twoColumn: {
  width: 260,
  height: 180,
  flexDirection: "column",
  borderRadius: 12,
  gap: 16,
  marginRight: 8,
},

  video: {
    width: "100%",
    height: 240,
    borderRadius: 12,
    marginTop: 10,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginRight: 8,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 120,
    height: 120,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  overlayText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
playIcon: {
  position: "absolute",
  top: "45%",
  left: "45%",
  backgroundColor: "rgba(0,0,0,0.6)",
  width: 50,
  height: 50,
  borderRadius: 25,
  justifyContent: "center",
  alignItems: "center",
},

playText: {
  color: "#fff",
  fontSize: 22,
  marginLeft: 3,
},
  videoModal: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  fullVideo: {
    width: "100%",
    height: "70%",
  },
  closeBtn: {
    marginTop: 20,
    padding: 10,
  },
});
