import { uploadImageTest } from '@/Service/userImage';
import { TextItem } from '@/type';
import { Video } from "expo-av";
import React, { useEffect, useRef } from 'react';
import { ActivityIndicator, Button, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { RichEditor, RichToolbar } from 'react-native-pell-rich-editor';
import ViewShot from 'react-native-view-shot';
import { EditableTextItem } from './DraggableRichText';

interface formVietChuLenAnh {
  html: string;
  setHtml: (value : string) => void;
  texts: TextItem[];
  setTexts: React.Dispatch<React.SetStateAction<TextItem[]>>;
  editingId: number | null;
  setEditingId: (value : number) => void;
  images: any[];
  saveImageData: (value : string, check : boolean) => void;
  setShowPostLoadingImage: (value: boolean) => void;
  isShowPostLoadingImage: boolean;
}
export default function ImageEditorScreen({isShowPostLoadingImage, setShowPostLoadingImage, html, setHtml, texts, setTexts, editingId, setEditingId, images, saveImageData} : formVietChuLenAnh) {
  const viewShotRef = useRef<ViewShot>(null);
  const richRef = useRef<RichEditor>(null);

  const isVideo = (url?: string) => {
  if (!url) return false;
  return url.match(/\.(mp4|mov|m3u8)$/i);
};

  const mediaUrl = images[0]?.image;
  const video = isVideo(mediaUrl);
  console.log("Image: ", images[0]?.image)
  // const [texts, setTexts] = useState<string[]>([]);
  // const [html, setHtml] = useState('');
  // const [texts, setTexts] = useState<TextItem[]>([]);
  // const [editingId, setEditingId] = useState<number | null>(null);

  // const addText = () => {
  //   if (!html.trim()) return;
  //   setTexts(prev => [...prev, html]);
  //   setHtml('');
  //   richRef.current?.setContentHTML('');
  //   console.log("Text Data: ", texts)
  // };
  const addText = () => {
  if (!html.trim()) return;
  setTexts(prev => [
    ...prev,
    {
      id: Date.now(),
      html,
      x: 100,
      y: 100,
      scale: 1,
      rotation: 0,
    },
  ]);
  setHtml('');
  richRef.current?.setContentHTML('');
  console.log("Data: ", texts)
};

const captureImage = async () => {
  try {
    const uri = await viewShotRef.current?.capture();
    console.log('Captured file:', uri);
    return uri; // ví dụ: file:///data/user/0/...
  } catch (e) {
    console.log(e);
  }
};

const saveImage = async () => {
  if(!video){
    const localUri = await captureImage();
    if (!localUri) return;

    // const cloudUrl = await uploadToCloudinary(localUri);
    // console.log('Cloudinary URL:', cloudUrl);

    // 👉 Gửi cloudUrl về backend lưu DB
    saveImageData(localUri, true)
    // const upload = await uploadImageCloud(localUri)

    // console.log("Upload Data Image: ", upload)
  }else{
    saveImageData(mediaUrl, false)
  }
  
};

const uploadImageCloud = async (uri: string) => {
  const form = new FormData()

    form.append("data", {
      uri: uri,
      type: "image/jpeg",
      name: "image.jpg"
    } as any)

    const res = await uploadImageTest({data: form})

    return res
  }

  useEffect(() => {
  if (editingId !== null) {
    setTimeout(() => {
      richRef.current?.focusContentEditor();
    }, 200);
  }
}, [editingId]);






  return (
  <View style={styles.container}>

    {/* Toolbar */}
    {editingId === null && (
      <View>
      <View style={styles.toolbar}>
      <RichToolbar
        editor={richRef}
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
      />
    </View>

    {/* Editor nhập chữ */}
    <View style={styles.editorBox}>
      <RichEditor
        ref={richRef}
        style={styles.richEditor}
        placeholder="Viết chữ lên ảnh..."
        onChange={setHtml}
      />
    </View>
    </View>
    )}

    {/* Edit text mode */}
    {editingId !== null && (
  <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    keyboardVerticalOffset={80} // chỉnh nếu toolbar cao
  >
    <ScrollView
      contentContainerStyle={{ paddingBottom: 40 }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.editPanel}>
        <RichToolbar
        editor={richRef}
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
      />
        <RichEditor
          ref={richRef}
          style={styles.editEditor}
          initialContentHTML={
            texts.find(t => t.id === editingId)?.html
          }
          onChange={(newHtml) => {
            setTexts(prev =>
              prev.map(t =>
                t.id === editingId ? { ...t, html: newHtml } : t
              )
            );
          }}
        />

        <View style={{ marginTop: 12 }}>
          <Button title="✅ Xong" onPress={() => setEditingId(null)} />
        </View>
      </View>
    </ScrollView>
  </KeyboardAvoidingView>
)}

    {/* Button action */}
    <View style={styles.actionRow}>
      <Button title="➕ Thêm chữ" onPress={addText} />
      <TouchableOpacity>
        <View>
          {isShowPostLoadingImage ? (
            <ActivityIndicator size="small" color="black" />
          ) : 
          (
            <Button title="💾 Lưu ảnh" onPress={saveImage} />
          )
        }
        </View>
      </TouchableOpacity>
      
    </View>

    {/* Image preview */}
    <ViewShot
      ref={viewShotRef}
      options={{
        format: "jpg",
        quality: 0.95,
        result: "tmpfile",
      }}
    >
      <View style={styles.imageWrapper}>
        {/* <Image
          source={{ uri: images[0]?.image }}
          style={styles.image}
        /> */}

        {video ? (
  <Video
    source={{ uri: mediaUrl }}
    style={styles.image}
    resizeMode="contain"
    shouldPlay
    useNativeControls
  />
) : (
  <Image
    source={{ uri: mediaUrl }}
    style={styles.image}
  />
)}

        {texts.map(t => (
          <EditableTextItem
            key={t.id}
            html={t.html}
            x={t.x}
            y={t.y}
            scale={t.scale}
            rotation={t.rotation}
            onPress={() => setEditingId(t.id)}
          />
        ))}
      </View>
    </ViewShot>
  </View>
);

}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // paddingTop: 60,
    backgroundColor: "#F8FAFC",
  },

  toolbar: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
  },

  editorBox: {
    backgroundColor: "#FFFFFF",
    margin: 12,
    borderRadius: 12,
    padding: 8,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  richEditor: {
    minHeight: 50,
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 12,
  },

  imageWrapper: {
    margin: 12,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#000",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },

  image: {
    width: "100%",
    height: 300,
  },

  editPanel: {
    backgroundColor: "#FFFFFF",
    margin: 12,
    padding: 12,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  editEditor: {
    minHeight: 100,
    marginBottom: 12,
  },
});