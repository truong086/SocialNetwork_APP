import { TextItem } from '@/type';
import ImageEditorScreen from '@/VietChuLenAnh/ImageEditorScreen';
import React, { useEffect } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import CategoryShow from './categoryShow';

interface fomrPostCheckProps  {
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  html: string;
  setHtml: (value : string) => void;
  texts: TextItem[];
  setTexts: React.Dispatch<React.SetStateAction<TextItem[]>>;
  editingId: number | null;
  setEditingId: (value : number) => void;
  images: any[];
  categorys: any[];
  clickCategory: (value: number) => void;
  saveImageData: (value : string) => void;
  setShowPostLoadingImage: (value : boolean) => void;
  isShowPostLoadingImage: boolean;
}
const FormVietChuVaoAnh = (
    {
        visible, 
        setVisible,
        html, 
        setHtml,
         texts, 
         setTexts, 
         editingId, 
         setEditingId,
         images,
         categorys,
         clickCategory,
         saveImageData,
         setShowPostLoadingImage,
         isShowPostLoadingImage
    } : fomrPostCheckProps) => {
  const scaleAnim = new Animated.Value(0.8)


  const openModal = () => {
    // setVisible(true)
    Animated.spring(scaleAnim, {
      toValue: 1.1,
      useNativeDriver: true,
    }).start()
  }

  useEffect(() => {
    if(visible === true){
        openModal()
    }
  }, [visible])
  
  const closeModal = () => {
    setVisible(false)
    scaleAnim.setValue(0.8)
  }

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
            <ScrollView style={{height: 600}}>
              <ImageEditorScreen isShowPostLoadingImage={isShowPostLoadingImage} setShowPostLoadingImage={setShowPostLoadingImage} saveImageData={saveImageData} images={images} html={html} setHtml={setHtml} texts={texts} setTexts={setTexts} editingId={editingId} setEditingId={setEditingId} />
              <CategoryShow
              categoryList={categorys}
              clickCategory={clickCategory}
            />
            </ScrollView>

            <View style={{flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 20}}>
                        <TouchableOpacity onPress={() => closeModal()}>
                            <Text style={styles.closeText}>Đóng</Text>
                          </TouchableOpacity>
                        </View>
          </Animated.View>
          
        </Pressable>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  closeText: {
    textAlign: "center",
    color: "#999",
    marginTop: 15,
  },
  closeChon: {
    textAlign: "center",
    color: "blue",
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

export default FormVietChuVaoAnh
