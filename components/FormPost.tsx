import { Video } from 'expo-av';
import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { RichEditor, RichToolbar } from "react-native-pell-rich-editor";
import CategoryShow from './categoryShow';

interface fomrPostProps  {
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  images: any[];
  categorys: any[];
  clickCategory: (value: number) => void;
  submit?: () => void;
  setHtml: (value: string) => void;
  isLoading: boolean;
}
const CenterFormModal = ({visible, setVisible, images, categorys, clickCategory, submit, setHtml, isLoading} : fomrPostProps) => {
  const richText = useRef<RichEditor>(null);
  //  const [html, setHtml] = useState("");
  // const submit = () => {
  //   console.log("Nội dung HTML:", html);
  // };
  const scaleAnim = new Animated.Value(0.8)

  const openModal = () => {
    // setVisible(true)
    Animated.spring(scaleAnim, {
      toValue: 1.1,
      useNativeDriver: true,
    }).start()
  }

  useEffect(() => {
    if(visible)
      openModal()
  }, [visible])
  
  const closeModal = () => {
    setVisible(false)
    scaleAnim.setValue(0.8)
  }

  const isVideo = (url: string) => {
    return url.match(/\.(mp4|mov|m3u8)$/i);
  };
  return (
    <View style={styles.container}>
      {/* BUTTON OPEN */}
      {/* <TouchableOpacity style={styles.openBtn} onPress={openModal}>
        <Text style={styles.openText}>Mở Form</Text>
      </TouchableOpacity> */}

      {/* MODAL */}
      <Modal transparent visible={visible} animationType="fade">
        <Pressable style={styles.overlay}>
          <Animated.View
            style={[
              styles.modalBox,
              { transform: [{ scale: scaleAnim }] },
            ]}
          >
      <FlatList
  data={images}
  keyExtractor={(item) => item.id.toString()}
  numColumns={3}
  keyboardShouldPersistTaps="handled"
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{ paddingBottom: 24 }}
            ListFooterComponent={() => (
              <View>
                <Text style={{marginTop: 20, fontWeight: "bold", marginBottom: 10}}>Category: </Text>
                <CategoryShow
        categoryList={categorys}
        clickCategory={clickCategory}
      />
              </View>
            )}
  ListHeaderComponent={() => (
    <View>
      

      {/* EDITOR */}
      <Text style={styles.label}>Nội dung:</Text>

      <RichToolbar
        editor={richText}
        actions={[
          "keyboard",
          "bold",
          "italic",
          "underline",
          "strikeThrough",
          "unorderedList",
          "orderedList",
          "link",
          "foreColor",
        ]}
        foreColorMap={{
          red: "#e74c3c",
          blue: "#3498db",
          green: "#2ecc71",
          black: "#000000",
        }}
      />

      <RichEditor
        ref={richText}
        onChange={setHtml}
        placeholder="Hãy nhập nội dung..."
        style={[styles.editor, { marginBottom: 50 }]}
      />
      {/* CATEGORY */}
      
    </View>
  )}

  renderItem={({ item }) => {
  const video = isVideo(item.image);

  return (
    <View style={{ flex: 1, margin: 6 }}>
      {video ? (
        <View style={{ position: "relative" }}>
          <Video
            source={{ uri: item.image }}
            style={{ width: "100%", height: 120, borderRadius: 12 }}
            resizeMode="cover"
            shouldPlay={false}
            isMuted
          />

          {/* ICON PLAY */}
          <View style={styles.playIcon}>
            <Text style={{ color: "#fff", fontSize: 20 }}>▶</Text>
          </View>
        </View>
      ) : (
        <Image
          source={{ uri: item.image }}
          style={{ width: "100%", height: 120, borderRadius: 12 }}
        />
      )}
    </View>
  );
}}

/>

      
        
            

            <TouchableOpacity style={styles.submitBtn} onPress={submit}>
              {isLoading ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <Text style={styles.submitText}>Xác nhận</Text>
              )}
              
            </TouchableOpacity>
            <TouchableOpacity onPress={() => closeModal()}>
                <Text style={styles.closeText}>Đóng</Text>
              </TouchableOpacity>
          </Animated.View>
        </Pressable>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  playIcon: {
  position: "absolute",
  top: "40%",
  left: "40%",
  backgroundColor: "rgba(0,0,0,0.6)",
  width: 36,
  height: 36,
  borderRadius: 18,
  justifyContent: "center",
  alignItems: "center",
},

  closeText: {
    textAlign: "center",
    color: "#999",
    marginTop: 15,
  },
  containers: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  toolbar: {
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
    marginBottom: 10,
  },
  editor: {
    minHeight: 100,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 10,
    backgroundColor: "#fff",
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center'
  },

  openBtn: {
    backgroundColor: '#4f46e5',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },

  openText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },

  overlay: {
    flex: 1, // Để làm bản chính
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    fontSize: 14,
  },

  submitBtn: {
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 10,
  },

  submitText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
})

export default CenterFormModal
