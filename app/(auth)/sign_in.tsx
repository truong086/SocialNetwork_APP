import CustomButton from '@/components/CustomButton'
import CustomInput from '@/components/CustomInput'
import { LoginData } from '@/Service/LoginApi'
import { useAuth } from '@/src/context/AuthContext'
import useAuthBear from '@/store/auth.store'
import { Link, router } from 'expo-router'
import React, { useState } from 'react'
import { Alert, Text, View } from 'react-native'

const sign_in = () => {
  const [submit, setSubmit] = useState(false)
  const {isAuthenticated, user, setUser, setIsAuthenticated} = useAuthBear()
  const [form, setForm] = useState({
    username: '',
    password: ''
  })

  const {login} = useAuth();
  const logins = async () => {
    if(form.password.trim() === "" || form.username.trim() === "")
      return Alert.alert("Thông báo", "Data Null")
    setSubmit(true)
    const res = await LoginData({username: form.username, password: form.password})
    if(res.success === true){
      setUser(res.content)
      setIsAuthenticated(true)
      login(res.content.token, res.content)
      setTimeout(() => {
        router.push("/")
        setSubmit(false)
      }, 2000)
    }else{
      Alert.alert("Thông báo", "Sai tài khoản hoặc mật khẩu")
      setSubmit(false)
    }
    
    console.log("Data Login: ", JSON.stringify(res.content, null, 2))
  }
  return (
    <View className='gap-10 bg-white rounded-lg p-5 mt-5'>
      <CustomInput 
      placeholder='Enter Text' 
      value={form.username} 
      onChangeText={(text) => setForm((prev) => ({...prev, username: text}))}
      label='Username Or Email'
      keyboardType='email-address'
      />

      <CustomInput
        placeholder = "Enter password"
        value = {form.password}
        onChangeText={(text) => setForm((prev) => ({...prev, password: text}))}
        label='Password'
        secureTextEntry={true}
       />

       <CustomButton title='Sign In'
        isLoading={submit}
        onPress={logins} />

        <View className='flex justify-center mt-5 flex-row gap-2'>
          <Text className='base-regular text-gray-100'>
            Don't have an account?
          </Text>
          <Link href="/(auth)/sign_up" className='base-bold text-primary'>Sign Up</Link>
        </View>
    </View>
  )
}

export default sign_in