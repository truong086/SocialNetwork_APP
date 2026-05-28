import CustomButton from '@/components/CustomButton';
import CustomButtonImage1Image from '@/components/CustomButtonImage1Image';
import CustomInput from '@/components/CustomInput';
import CustomBottomImagePicker from '@/components/dialogAll';
import ModalSelector from '@/components/SelectorTest';
import { AddUser } from '@/Service/LoginApi';
import { Nation } from '@/type';
import * as ImagePicker from "expo-image-picker";
import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Text, View } from 'react-native';

const sign_up = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [form, setForm] = useState({
        phone: "",
        fullname: "",
        username: "", 
        email: "",
        password: "",
        quocgia: ""
    })

    const [isCheck, setCheck] = useState<boolean>(false)
    // const [image, setImages] = useState<any[]>([]); // Chọn nhiều ảnh
    const [image, setImages] = useState<any | null>(null)
    const [selected, setSelected] = useState<Nation | null>(null)

    useEffect(() => {
      console.log("Data: ", selected?.label)
    }, [selected])
      const pickImages = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
          Alert.alert("Thông báo", "Bạn cần cho phép truy cập ảnh");
          return;
        }
    
        const result = await ImagePicker.launchImageLibraryAsync({
          // allowsMultipleSelection: true, // Chọn nhiều ảnh
          allowsMultipleSelection: false, // Chọn 1 ảnh
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          quality: 1,
        });
    
        if (!result.canceled) {
          // setImages((prev) => [...prev, ...result.assets]);
          setImages(result.assets[0]); // 👉 chỉ lấy 1 ảnh
        }
      };
    
      const getExtension = (mime? : string) => {
        if(!mime) return "jpg"

        return mime.split("/")[1] // image/jpeg -> jpeg
      }
      
      const submit = async () => {
        // console.log("Đã vào")
        // const res = await testAPI()

        // setCheck(true)
        // console.log("Data: ", JSON.stringify(res, null, 2))
        form.quocgia = selected?.label
        if(!checkData())
            return Alert.alert("Thông báo", "Data Null")
        if(image === null) return Alert.alert("Thông báo", "Image Null")

        const regex = /^[a-zA-Z\u4E00-\u9FFF\s]*$/;
        if(!regex.test(form.fullname))
          return Alert.alert("Thông báo", "Nhập tiếng Anh hoặc tiếng Trung")

        setIsSubmitting(true)
        const ext = getExtension(image.mimeType)
        const fileName =  `${Date.now()}.${ext}`

        const formdata = new FormData()
        formdata.append("phone", form.phone)
        formdata.append("fullname", form.fullname)
        formdata.append("username", form.username)
        formdata.append("email", form.email)
        formdata.append("password", form.password)
        formdata.append("quocgia", form.quocgia)
        // formdata.append("image", {
        //       uri: image.uri,
        //       // type: "image/jpeg",
        //       type: image.type,
        //       // name: image.fileName,
        //       name: fileName
        //     } as any)
        formdata.append("image", {
              uri: image.uri,
              // type: "image/jpeg",
              name: `image_${Date.now()}.jpg`,
                    type: "image/jpeg",
            } as any)
        // if(image !== null){
        //   // formdata.append("image", image)
        //     formdata.append("image", {
        //       uri: image.uri,
        //       type: "image/jpeg",
        //       name: image.fileName
        //     } as any)
        // }

        console.log("Form Data: ", JSON.stringify(formdata, null, 2))
        console.log("Image: ", image)
        const res = await AddUser({data: formdata})
        setIsSubmitting(false)
        setCheck(true)
        setImages(null)
        console.log("Data: ", res?.data)
      }
      
      // Xóa ảnh khi chọn nhiều ảnh
      // const removeImage1 = (uri) => {
      //   setImages(image.filter((img) => img.uri !== uri));
      // };

      // Xóa 1 ảnh
      const removeImage1 = () => {
        // setImages(image.filter((img) => img.uri !== uri));
        setImages(null)
      };

      const checkData = () => {
        if(form.fullname.trim() === ""
           || form.email.trim() === ""
           || form.password.trim() === ""
           || form.phone.trim() === ""
           || form.username.trim() === ""
           || form.quocgia === null 
           || form.quocgia.trim() === "")
              return false

        return true
      }

  return (
    <View className='gap-10 bg-white rounded-lg p-5 mt-5'>
          <CustomInput placeholder='Enter your username' 
                value = {form.username} 
                onChangeText={(text) => setForm((prev) => ({...prev, username: text}))} // Set dữ liệu cho email
                label='Username'
            />

            <CustomInput placeholder='Enter your fullname' 
                value = {form.fullname} 
                onChangeText={(text) => setForm((prev) => ({...prev, fullname: text}))} // Set dữ liệu cho email
                label='full Name'
            />
            
            <CustomInput placeholder='Enter your Phone'
                value = {form.phone} 
                onChangeText={(text) => setForm((prev) => ({...prev, phone: text}))} // Set dữ liệu cho email
                label='Phone'
                keyboardType='phone-pad'
            />
    <CustomInput placeholder='Enter your Email' 
                value = {form.email} 
                onChangeText={(text) => setForm((prev) => ({...prev, email: text}))} // Set dữ liệu cho email
                label='Email'
                keyboardType='email-address'
            />

    <CustomInput placeholder='Enter your Password' 
                value = {form.password} 
                onChangeText={(text) => setForm((prev) => ({...prev, password: text}))}
                label='Password'
                secureTextEntry={true}
            />
            
            <ModalSelector selected={selected} setSelected={setSelected} />

            <CustomButtonImage1Image 
       onPress={pickImages}
       images={image}
       removeImage={removeImage1} />


       {/* <CustomBottomImagePicker 
        selectedImage={image}
        setSelectedImage={setImages}
       /> */}

       <CustomBottomImagePicker 
       visible={isCheck} 
       setVisible={setCheck}  />
      {/* <LoadingButton /> */}
            <CustomButton title='Sign Up' 
            isLoading={isSubmitting}
            onPress={submit} />

            <View className='flex justify-center mt-5 flex-row gap-2'>
                <Text className='base-regular text-gray-100'>
                    Already have an account?
                </Text>
                <Link href="/sign_in" className='base-bold text-primary'>
                    Sign In
                </Link>
            </View>
      
    </View>
  )
}

export default sign_up