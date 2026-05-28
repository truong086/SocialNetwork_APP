import React from 'react';
import { Dimensions, Pressable } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue
} from 'react-native-reanimated';
import RenderHTML from 'react-native-render-html';

const { width } = Dimensions.get('window');

interface Props {
  html: string;
  onPress?: () => void;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
}

export const EditableTextItem = ({ html, onPress, x=0, y=0, scale=1, rotation=0 }: Props) => {
  console.log("HTML: ", html)
  const translateX = useSharedValue(x);
  const translateY = useSharedValue(y);
  const scaleValue = useSharedValue(scale);
  const rotationValue = useSharedValue(rotation);

  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const startScale = useSharedValue(1);
  const startRotation = useSharedValue(0);

  const pan = Gesture.Pan()
    .onBegin(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
    })
    .onUpdate(e => {
      translateX.value = startX.value + e.translationX;
      translateY.value = startY.value + e.translationY;
    })

  const pinch = Gesture.Pinch()
    .onBegin(() => { startScale.value = scaleValue.value })
    .onUpdate(e => { scaleValue.value = startScale.value * e.scale })
    .shouldCancelWhenOutside(false); 

  const rotate = Gesture.Rotation()
    .onBegin(() => { startRotation.value = rotationValue.value })
    .onUpdate(e => { rotationValue.value = startRotation.value + e.rotation })
    .shouldCancelWhenOutside(false);


  // 🟢 KÉO 
  //  const pan = Gesture.Pan() 
  //  .onBegin(() => 
  //   { startX.value = translateX.value; 
  //     startY.value = translateY.value; }) 
  // .onUpdate(e => 
  //   { translateX.value = startX.value + e.translationX; 
  //     translateY.value = startY.value + e.translationY; }) 
  // .shouldCancelWhenOutside(false); 

  // const pinch = Gesture.Pinch() 
  // .onBegin(() => { startScale.value = scale.value; }) 
  // .onUpdate(e => { scale.value = startScale.value * e.scale; }) 
  // .shouldCancelWhenOutside(false); 

  // const rotate = Gesture.Rotation() 
  // .onBegin(() => { startRotation.value = rotation.value; }) 
  // .onUpdate(e => { rotation.value = startRotation.value + e.rotation; }) 
  // .shouldCancelWhenOutside(false);

  const gesture = Gesture.Simultaneous(pan, pinch, rotate);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scaleValue.value },
      { rotateZ: `${rotationValue.value}rad` },
    ],
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={[{ position: 'absolute' }, style]}
      >
        <Pressable onPress={onPress}>
          <RenderHTML contentWidth={width} source={{ html }} />
      </Pressable>
      </Animated.View>
    </GestureDetector>
  );
};


