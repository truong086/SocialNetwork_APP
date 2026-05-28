import CustomBottomImagePicker from '@/components/dialogImages'
import FormCheckBox from '@/components/FormCheckBox'
import CenterFormModal from '@/components/FormPost'
import FormVietChuVaoAnh from '@/components/FormVietChuVaoAnh'
import SelectableImageItem from '@/components/selectImagesClick'
import UserHorizontalCard from '@/components/UserInfo'
import { getFileExtension, getFileType } from "@/Helper/index"
import { getCategory } from '@/Service/categoryAPI'
import { addPostData } from '@/Service/postAPI'
import useFetch from '@/Service/userFetch'
import { findAllImageByUser, uploadImageData, uploadImageEditPost } from '@/Service/userImage'
import { useAuth } from '@/src/context/AuthContext'
import { TextItem } from '@/type'
import * as FileSystem from "expo-file-system/legacy"
import * as MediaLibrary from 'expo-media-library'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const userImage = () => {

    const [image, setImages] = useState([])
    const [isUpload, setUpload] = useState(false)
    const [selectMode, setSelectMode] = useState(false); // bật/tắt chọn
    const [selectedIds, setSelectedIds] = useState<any[]>([]); // id ảnh đã chọn
    const [isShowPostForm, setPostForm] = useState(false)
    const [categoryId, setCategoryId] = useState(0)
    const [html, setHtml] = useState("")
    const [isLoadingAddPost, setLoadingAddPost] = useState(false)
    const [isShowCheckBox, setShowCheckBox] = useState(false)
    const [selected, setSelected] = useState<any | "">("");
    const [html2, setHtml2] = useState('');
    const [texts, setTexts] = useState<TextItem[]>([]);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [isShowPostForm2, setPostForm2] = useState(false)
    const [isShowPostLoadingImage, setShowPostLoadingImage] = useState(false)

    const [post, setPost] = useState({
      images: [],
      title: "",
      description: "",
      isBackground: false,
      category_id: 0
    })

    const {user} = useAuth()
        const {
            data: test,
            loading: testLoading,
            error: testError,
            refetch
        } = useFetch(() => findAllImageByUser())
    const onClick = () => {
        
    }

    const {
      data: findAllCategory,
      loading: categoryLoading,
      error: categoryError
    } = useFetch(() => getCategory())

    console.log("Data category: ", JSON.stringify(findAllCategory, null, 2))
    const uploadImage = async () => {
        if(image.length <= 0){
            return Alert.alert("Thông báo", "Image Null")
        }

        try{
            setUpload(true)
            const data = new FormData()
            image.forEach((item, index) => {
                data.append("file", {
                    uri: item.uri,
                    name: `image_${index}.jpg`,
                    type: "image/jpeg",
                } as any)
            })
            
            // console.log("Data Image FormData: ", data)
            const res = await uploadImageData({data})
            if(res.success){
                refetch()
                setImages([])
            }
            // console.log("Đã vào: ", JSON.stringify(res, null, 2))
        }catch(e){
            console.log(e)
        }finally{
            setUpload(false)
        }
    }

    const toggleSelect = (data : any) => {
        // setSelectedIds(prev => 
        //     prev.includes(data.id) ? 
        //     prev.filter(x => x.id !== data.id)
        //     : [...prev, data]
        // )
        setSelectedIds(prev => {
          const exists = prev.some(x => x.id == data.id)

          if(exists) // Nếu ảnh đã tồn tại trong mảng thì bỏ chọn
            return prev.filter(x => x.id !== data.id)
          
          // Thêm chọn
          return [...prev, {id: data.id, image: data.image, publicId: data.public_id}]
        })

        console.log("Image: ", data.image)
    }

    const addPost = async () => {

      if(categoryId === 0 || html.trim() === "" || selectedIds.length <= 0)
          return Alert.alert("Thông báo", "Data null")
      
      // setPost({
      //   images: selectedIds,
      //   category_id: categoryId,
      //   description: html,
      //   isBackground: false,
      //   title: "Add"
      // })

      try{
      setLoadingAddPost(true)
        const postData = {
          images: selectedIds,
          category_id: categoryId,
          description: html,
          isBackground: false,
          title: "Add"
        }

        const res = await addPostData({data: postData})
        console.log("Post Add: ", res)
      }catch(e){
        console.log(e)
      }finally{
        setLoadingAddPost(false)
        setPostForm(false)
      }
    }

    const saveImageData = async (value : string, check : boolean) => {
      // console.log("Check Data: ", check)
      if(categoryId === 0)
          return Alert.alert("Thông báo", "Category null")
      if(check){
        try{
          setShowPostLoadingImage(true)

          // const response = await fetch(value);
          // const blob = await response.blob(); // Blob nhị phân
          // const form = new FormData()

          // form.append("images", {
          //   uri: blob,
          //   type: "image/jpeg",
          //   name: "image.jpg"
          // } as any)
          // form.append("category_id", categoryId)
          const form = new FormData()

          form.append("images", {
            uri: value,
            type: "image/jpeg",
            name: "image.jpg"
          } as any)
          form.append("category_id", categoryId)

          const res = await uploadImageEditPost({data: form})
          refetch()
          setPostForm2(false)
          Alert.alert("Thông báo", "Success")
          return res
        }catch(e){
          console.log(e)
        }finally{
          setShowPostLoadingImage(false)
        }
      }else{
        try{
          setShowPostLoadingImage(true)
          let arr = []
          arr.push({id: selectedIds[0]?.id, image: selectedIds[0]?.image, publicId: selectedIds[0]?.public_id})
          const postData = {
            images: arr,
            category_id: categoryId,
            description: "",
            isBackground: true,
            title: "Add"
          }
          const res = await addPostData({data: postData})
          // console.log("Post Add: ", res)
          Alert.alert("Thông báo", "Success")
          
        }catch(e){
          console.log(e)
        }finally{
          setShowPostLoadingImage(false)
        }
      }
      
      
    }
    
    const setShowCheckBoxData = (value : boolean) => {
      setCategoryId(0)
      setShowCheckBox(value)
    }

    const SaveImagePhone = async () => {
  const { status } = await MediaLibrary.requestPermissionsAsync();
  if (status !== "granted") {
    alert("Cần quyền truy cập thư viện");
    return;
  }

  try {
    for (const item of selectedIds) {
      const url = item.image; // Cloudinary URL

      const ext = getFileExtension(url);
      const type = getFileType(url);

      const fileUri =
        FileSystem.documentDirectory +
        `${type}_${Date.now()}${ext}`;

      // ⬇️ Download file
      const { uri } = await FileSystem.downloadAsync(url, fileUri);

      // 💾 Save to gallery
      await MediaLibrary.saveToLibraryAsync(uri);
    }

    alert("Đã lưu ảnh & video vào thư viện 🎉");
  } catch (err) {
    console.log("Save error:", err);
    alert("Lỗi khi lưu file");
  }
};
  return (
    <SafeAreaView className='bg-white h-full'>
      
        <View>
          
            <View style={{
            flexDirection: "row",
            alignItems: "center"
        }}>
          {selectedIds.length > 0 && (
            <View style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 20
            }}>
              <TouchableOpacity style={{
                width: 100,
                marginRight: "auto",
                left: 20
            }} className='custom-btn' onPress={() => setShowCheckBoxData(true)}>
                <Text className="text-white-100 paragraph-semibold">
                    Post
                </Text>
            </TouchableOpacity>

            <TouchableOpacity style={{
                width: 100,
                marginRight: "auto",
                left: 20
            }} className='custom-btn' onPress={() => SaveImagePhone()}>
                <Text className="text-white-100 paragraph-semibold">
                    Save
                </Text>
            </TouchableOpacity>
            </View>
            
          )}
            <TouchableOpacity style={{
                width: 100,
                marginLeft: "auto",
                right: 20
            }} className='custom-btn' onPress={() => {
    setSelectMode(!selectMode);
    setSelectedIds([]);
  }}>
                <Text style={{fontSize: 10}} className="text-white-100 paragraph-semibold">
                    {selectMode ? "Cancel selection" : "Select a photo"}
                </Text>
            </TouchableOpacity>
  
            
        </View>

        </View>
        <FormCheckBox 
        visible={isShowCheckBox} 
        setVisible={setShowCheckBox} 
        selected={selected} 
        setSelected={setSelected}
        setPostForm={setPostForm}
        isShowPostForm2={isShowPostForm2}
        setPostForm2={setPostForm2}
         />

        <CenterFormModal 
        visible={isShowPostForm} 
        setVisible={setPostForm} 
        images={selectedIds} 
        categorys={findAllCategory} 
        clickCategory={setCategoryId} 
        submit={addPost}
        setHtml={setHtml}
        isLoading={isLoadingAddPost}
         />
         <FormVietChuVaoAnh
          images={selectedIds}
          visible={isShowPostForm2} 
          setVisible={setPostForm2} 
          html={html2} 
          setHtml={setHtml2} 
          texts={texts} 
          setTexts={setTexts} 
          editingId={editingId} 
          setEditingId={setEditingId}
          categorys={findAllCategory} 
          clickCategory={setCategoryId}
          saveImageData={saveImageData}
          isShowPostLoadingImage={isShowPostLoadingImage}
          setShowPostLoadingImage={setShowPostLoadingImage}
           />
      <UserHorizontalCard avatar={user.image} email={user.email} name={user.fullname} online={true} onPress={() => router.push("/(tab)/userInfo")} />
           <View style={{
            width: 300,
            margin: "auto"
           }}>
            <CustomBottomImagePicker
        images={image}
        setImages={setImages}
        upload = {uploadImage}
        isLoading={isUpload}
       />
           </View>
           {testLoading ? (
            // Hiệu ứng Loading
            <ActivityIndicator
            size="large"
            color="#0000ff"
            className='mt-10 self-center'
          />
           ) : (
            <FlatList
                style={{
                    paddingHorizontal: 20
                }}

                data={test}
                // renderItem={({item}) => (
                //     <View>
                //         <Text>{item.image}</Text>
                //         <Image source={{uri: item.image}} className='w-full h-52 rounded-lg'
                //                     resizeMode='cover'
                //                     style={{
                //                         width: "100%",   // w-full
                //                         height: 208,     // h-52 = 13rem = 208px
                //                         borderRadius: 8, // rounded-lg
                //                     }} />
                //     </View>
                // )}
                // renderItem={({item}) => <ImageSelectableItem  item={item} />}
                renderItem={({item}) => {
    // const isSelected = selectedIds.includes(item.id);
    // const order = selectedIds.indexOf(item.id) + 1;

    const isSelected = selectedIds.some(x => x.id == item.id);
    const order = selectedIds.findIndex(x => x.id == item.id) + 1;

    return (
      // <SelectableImageItem
      //   id={item.id}
      //   image={item.image}
      //   isSelected={isSelected}
      //   order={order}
      //   selectMode={selectMode}
      //   onToggle={() => toggleSelect(item.id)}
      //   onLongPress={() => setSelectMode(true)}
      // />
      <SelectableImageItem
        id={item.id}
        image={item.image}
        isSelected={isSelected}
        order={order}
        selectMode={selectMode}
        onToggle={() => toggleSelect(item)}
        onLongPress={() => setSelectMode(true)}
      />
    );
  }}
                keyExtractor={(item) => item.id.toString()}
                className='px-5'
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: 'center',
                    gap: 16,
                    marginVertical: 16
                }}
                contentContainerStyle={{ // Căn chỉnh khung hình điện thoại
                    paddingBottom: 100
                }}
            />
           )}

    </SafeAreaView>
  )
}

const SIZE = 100;
const styles = StyleSheet.create({
  imageWrapper: {
    width: SIZE,
    height: SIZE,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  checkbox: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#fff",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  selectBtn: {
    backgroundColor: "#6366F1",
    margin: 16,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  selectText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  selectedBox: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },

  selectedTitle: {
    fontWeight: "700",
    marginBottom: 8,
  },

  previewImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 8,
  },
});
export default userImage