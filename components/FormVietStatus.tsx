import { useAuth } from '@/src/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import CategoryShow from './categoryShow';

interface typeVietStatus{
  status: string;
  openStatus: boolean;
  setOpenStatus: (value : boolean) => void;
  setStatus: (value : string) => void;
  addPost?: () => void;
  findAllCategory: any[];
  setCategoryIdStatus: (value : number) => void;
}

const FormVietStatus = ({
    status = "",
    openStatus,
    setOpenStatus,
    setStatus,
    addPost,
    findAllCategory,
    setCategoryIdStatus
}: typeVietStatus) => {
    const {user} = useAuth()
    const [isFocus, setFocus] = useState(false)
  return (
    <View>
      <View style={{
        flexDirection: "row",
        marginBottom: 20
      }}>
        <Image style={{
            width: 36,
            height: 36,
            borderRadius: 28,
            marginTop: 5
        }} source={{uri: user.image}} />
        <Pressable
          style={styles.fakeInput}
          onPress={() => {
            router.setParams({category: 0})
            setCategoryIdStatus(0)
            setOpenStatus(true)
          }}
        >
          <Text style={styles.placeholder}>
            Bạn đang nghĩ gì?
          </Text>
        </Pressable>
        <Ionicons onPress={() => router.push("/(tab)/userImage")} size={38} color='#5D5F6D' name="film-outline" style={{marginTop: 6}}></Ionicons>
      </View>
      <Modal
  visible={openStatus}
  animationType="slide"
  transparent
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalBox}>
      
      {/* Header */}
      <View style={styles.modalHeader}>
        <Pressable onPress={() => setOpenStatus(false)}>
          <Text style={styles.closeText}>Đóng</Text>
        </Pressable>

        <Text style={styles.title}>Tạo bài viết</Text>

        <Pressable
          disabled={!status.trim()}
          style={[
            styles.postBtn,
            !status.trim() && { opacity: 0.5 }
          ]}
          onPress={addPost}
        >
          <Text style={styles.postText}>Đăng</Text>
        </Pressable>
      </View>
          <View>

        <CategoryShow
      categoryList={findAllCategory}
      clickCategory={setCategoryIdStatus}
    />
      {/* Body */}
      <TextInput
        autoFocus
        multiline
        placeholder="Bạn đang nghĩ gì?"
        value={status}
        onChangeText={setStatus}
        style={styles.textInput}
      />

      
      </View>
    </View>
  </View>
</Modal>

    </View>
    
  )
}

const styles = StyleSheet.create({
  fakeInput: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 25,
    marginBottom: 10,
    width: 300,
    marginLeft: 10,
    marginRight: 10
  },
  placeholder: {
    color: "#999",
    fontSize: 15,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  modalBox: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: "85%",
    padding: 15,
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  closeText: {
    color: "#1877F2",
    fontSize: 16,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
  },
  postBtn: {
    backgroundColor: "#1877F2",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  postText: {
    color: "#fff",
    fontWeight: "600",
  },

  textInput: {
    // flex: 1,
    fontSize: 16,
    textAlignVertical: "top",
    // marginTop: 100
  },
});



export default FormVietStatus