import * as MediaLibrary from 'expo-media-library';
import React, { useRef, useState } from 'react';
import { Button, Image, StyleSheet, TextInput, View } from 'react-native';
import ViewShot from 'react-native-view-shot';
import { DraggableTextListText } from './DraggableTextListText';

interface TextItem {
  id: number;
  text: string;
  x: number;
  y: number;
}

export const ImageEditor = () => {
  const [texts, setTexts] = useState<TextItem[]>([]);
  const [inputText, setInputText] = useState('');
  const viewShotRef = useRef<ViewShot>(null);

  const addText = () => {
    if (inputText.trim() === '') return;
    setTexts(prev => [
      ...prev,
      { id: Date.now(), text: inputText, x: 50, y: 50 }
    ]);
    setInputText('');
  };

  const updateTextPosition = (id: number, x: number, y: number) => {
    setTexts(prev => prev.map(t => t.id === id ? { ...t, x, y } : t));
  };

  const requestPermission = async () => {
  const { status } = await MediaLibrary.requestPermissionsAsync();
  if (status !== 'granted') {
    alert('Cần quyền truy cập thư viện ảnh');
    return false;
  }
  return true;
};
  const saveImage = async () => {
  const hasPermission = await requestPermission();
  if (!hasPermission) return;

  if (viewShotRef.current) {
    const uri = await viewShotRef.current.capture();

    const asset = await MediaLibrary.createAssetAsync(uri);
    await MediaLibrary.createAlbumAsync('MyAppImages', asset, false);

    alert('Lưu ảnh thành công 🎉');
    console.log('Saved image:', asset.uri);
  }
};

  return (
    <View style={{ flex: 1, marginTop: 30 }}>
      <TextInput
        value={inputText}
        onChangeText={setInputText}
        placeholder="Nhập chữ..."
        style={styles.input}
      />
      <Button title="Thêm chữ" onPress={addText} />
      <Button title="Lưu ảnh" onPress={saveImage} />

      <ViewShot ref={viewShotRef} style={styles.imageContainer} options={{ format: 'png', quality: 1 }}>
        <Image
          source={{ uri: 'http://res.cloudinary.com/duzvgvsj5/image/upload/v1765430999/Immage_User_Upload_ca/xxhkq3ztpoi0c61riqeg.png' }}
          style={styles.image}
        />

        {texts.map(item => (
          <DraggableTextListText
            key={item.id}
            text={item.text}
            initialX={item.x}
            initialY={item.y}
            onDragEnd={(x, y) => updateTextPosition(item.id, x, y)}
          />
        ))}
      </ViewShot>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    margin: 10,
    padding: 8,
    borderRadius: 6,
  },
  imageContainer: {
    flex: 1,
    margin: 10,
    backgroundColor: 'black',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
});
