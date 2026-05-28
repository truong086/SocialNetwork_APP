import { useAuth } from '@/src/context/AuthContext'
import { TabBarIconProps } from '@/type'
import { Ionicons } from '@expo/vector-icons'
import cn from 'clsx'
import { Redirect, Tabs } from 'expo-router'
import React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'

const TabBarIcon = ({focused, icon, title} : TabBarIconProps) => (
   <View className='tab-icon'>
    <Ionicons style={{
        }} name={icon} size={25} color={focused ? '#FE8C00' : '#5D5F6D'} />
    <Text className={cn('text-sm font-bold', focused ? 'text-primary' : 'text-gray-200')}>
        {title}
    </Text>
      
  </View>
  
)

const _layout = () => {
    const {user, loading} = useAuth()
  console.log("User: ", user)
    if(loading){
      return (
        <View style={{
          flex: 1,
          justifyContent: "center"
        }}>
          <ActivityIndicator size="large" />
        </View>
      )
    }

    if(!user){
      return <Redirect href="/(auth)/sign_in" />
    }
    // const {isAuthenticated, user} = useAuthBear()
    // console.log("IsAuthenticated: ", isAuthenticated)
    // console.log("user: ", user)
    // if(!isAuthenticated || user === null) return <Redirect href="/(auth)/sign_in" />
  // return <Slot />
     return (
      <Tabs screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          borderTopLeftRadius: 50,
          borderTopRightRadius: 50,
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
          marginHorizontal: 20,
          height: 80, 
          position: 'absolute',
          bottom: 40,
          backgroundColor: 'white',
          shadowColor: '#1a1a1a',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5
        }
      }}>
        <Tabs.Screen name='userImage' options={{
          title: "Home",
          tabBarIcon: ({focused}) => <TabBarIcon focused={focused} title="Home" icon="home-outline" />
        }} />

        <Tabs.Screen name='index' options={{
          title: "Xã hội",
          tabBarIcon: ({focused}) => <TabBarIcon focused={focused} title="Xã hội" icon="earth-outline" />
        }} />

        <Tabs.Screen name='userInfo' options={{
          title: "Info",
          tabBarIcon: ({focused}) => <TabBarIcon focused={focused} title="Info" icon="person-outline" />
        }} />
      </Tabs>
     ) 
}

export default _layout