import cn from 'clsx';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Platform, Text, TouchableOpacity } from 'react-native';
interface categoryList {
    categoryList: any[];
    clickCategory: (value : number) => void;
}
const CategoryShow = ({categoryList, clickCategory} : categoryList) => {
    const searchParams = useLocalSearchParams()
    const [active, setActive] = useState(Number(searchParams.category) || 0)
    const handlePress = (id : number) => {
        setActive(id)
        clickCategory(id)

        if(id == 0) router.setParams({category: 0})
        else router.setParams({category: id})
        
        // router.push({
        //     pathname: '/post',
        //     params: {
        //         category: String(3) // 👈 number → string
        //     }
        // })
    }
  return (
    <FlatList 
    data={categoryList}
    keyExtractor={(item) => item.id.toString()}
    horizontal // Cấu hình dữ liệu nằm ngang
    showsHorizontalScrollIndicator={false}
    contentContainerClassName='gap-x-2 pb-3'
    renderItem={({item}) => (
        <TouchableOpacity 
        key={item.id} 
        className={cn('filter', active === item.id ? 'bg-amber-500' : 'bg-white')}
        style={Platform.OS === 'android' ? {elevation: 5, shadowColor: '#878787'} : {}}
        onPress={() => handlePress(item.id)}
        >
            <Text className={cn('body-medium', active === item.id ? 'text-white' : 'text-gray-200')}>
                {item.name}
            </Text>
        </TouchableOpacity>
    )}
     />
  )
}

export default CategoryShow