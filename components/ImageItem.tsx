import React from 'react';
import { Image, View } from 'react-native';

interface imageData {
  image: string;
}
const ImageItem = ({image}: imageData) => {
  return (
    <View className='flex-1'>
        <Image source={{uri: image}} className='w-full h-52 rounded-lg'
            resizeMode='cover'
             />
    </View>
  )
}

export default ImageItem