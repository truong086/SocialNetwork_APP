import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import { Animated, TouchableOpacity } from "react-native";

interface likeType{
  checkLike: boolean;
  setLikes?: (value : number) => void;
}
export default function LikeButton({checkLike, setLikes} : likeType) {
  const scale = useRef(new Animated.Value(1)).current;
  const [liked, setLiked] = useState<boolean>(false);

  const animate = () => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.4, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
    ]).start();
  };

  useEffect(() => {
    setLiked(checkLike)
  }, [checkLike])

  const onLike = () => {
    setLiked(!liked);
    animate();
    setLikes()
  };

  return (
    <TouchableOpacity onPress={onLike}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <Ionicons
          name={liked ? "heart" : "heart-outline"}
          size={26}
          color={liked ? "red" : "#555"}
        />
      </Animated.View>
    </TouchableOpacity>
  );
}
