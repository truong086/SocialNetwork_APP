import PostCard from "@/components/BaiDang";
import PersonalInfoScreen from "@/components/InfoUserData";
import SelectableImageItem from "@/components/selectImagesClick";
import { addComment, addLikes, FindAllPostByUser } from "@/Service/postAPI";
import useFetch from "@/Service/userFetch";
import { FindAlluploadImageUser } from "@/Service/userImage";
import { useAuth } from "@/src/context/AuthContext";
import React, { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const MOCK_POSTS = [
  {
    id: 1,
    content: "Hôm nay trời đẹp ghê ☀️",
    images: ["https://picsum.photos/600/400"],
    likes: 120,
    comments: [],
  },
  {
    id: 2,
    content: "Một ngày làm việc hiệu quả 💻",
    likes: 45,
    comments: [],
  },
];

export default function ProfileScreen() {
  const [refreshing, setRefreshing] = useState(false);
  type TabType = "post" | "image" | "video";
  const [activeTab, setActiveTab] = useState<TabType>("post");
  const {user, logout} = useAuth()
  const [postData, setPosts] = useState<any | []>([])
    const {
      data: findAllPost,
      loading: PostLoading,
      error: PostError,
      refetch: refetData
    } = useFetch(() => FindAllPostByUser())

    const {
      data: findAllImageByUser,
      loading: ImageByUserLoading,
      error: ImageByUserError,
      refetch: refetImageAndLike
    } = useFetch(() => FindAlluploadImageUser())

    console.log("Image: ", JSON.stringify(findAllImageByUser, null, 2))

    useEffect(() => {
      setPosts(findAllPost?.content?.data || [])
    }, [findAllPost])
    // const postData = findAllPost?.content?.data || []
    const imageData = findAllImageByUser?.content?.data
    const likeTolta = findAllImageByUser?.content?.like
    const CommentTolta = findAllImageByUser?.content?.comment
    const PostTolta = findAllImageByUser?.content?.postTotal
    const ImageTolta = findAllImageByUser?.content?.imageTotal

  const filteredData = useMemo(() => { // Khi dữ liệu bị thay đổi sẽ gọi vào hàm này
    if (activeTab === "image") {
      return MOCK_POSTS.filter(p => p.images?.length);
    }
    // if (activeTab === "video") {
    //   return MOCK_POSTS.filter(p => p.video);
    // }
    return MOCK_POSTS;
  }, [activeTab]);
  const StatItem = ({ value, label }: any) => (
  <View style={styles.statItem}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const ActionButton = ({ text, primary }: any) => (
  <TouchableOpacity
    style={[styles.actionBtn, primary && styles.primaryBtn]}
    onPress={logout}
  >
    <Text style={[styles.actionText, primary && { color: "#fff" }]}>
      {text}
    </Text>
  </TouchableOpacity>
);

const Tab = ({ text, active, onPress }: any) => (
  <TouchableOpacity style={styles.tab} onPress={onPress}>
    <Text style={[styles.tabText, active && styles.activeTab]}>
      {text}
    </Text>
  </TouchableOpacity>
);


  // const onRefresh = useCallback(async () => {
  //   setRefreshing(true);
  //   // await refetchUserPost();
  //   setTimeout(() => setRefreshing(false), 1000);
  // }, []);

  const renderHeader = () => (
    <View>
      {/* Cover */}
      <Image
        source={{ uri: "https://picsum.photos/800/500" }}
        style={styles.cover}
      />
    {/* {user.image} email={user.email} name={user.fullname} */}
      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        <Image
          source={{ uri: user.image }}
          style={styles.avatar}
        />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{user.fullname}</Text>
        <Text style={styles.bio}>{user.email} 💙</Text>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <StatItem value={PostTolta} label="Article" />
        <StatItem value={ImageTolta} label="Image Total" />
        <StatItem value={likeTolta} label="Like Total" />
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <ActionButton text="Chỉnh sửa trang cá nhân" />
        <ActionButton text="Logout" primary />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
  <Tab
    text="Article"
    active={activeTab === "post"}
    onPress={() => setActiveTab("post")}
  />
  <Tab
    text="Image"
    active={activeTab === "image"}
    onPress={() => setActiveTab("image")}
  />
  <Tab
    text="Info"
    active={activeTab === "video"}
    onPress={() => setActiveTab("video")}
  />
</View>
    </View>
  );

  const checkLikeAdd = async (id : number) => {
    try{
       try{
          const res = await addLikes({id: id})
      
          console.log("Likes: ", res)
          const success = res?.success || false
          const idNew = res?.content?.postId
          const likeNew = res?.content?.totalLike
          if(success){
            // test.map(p => p.id === idNew ? {...p, likes: likeNew} : p)
            // Đặt lại dữ liệu like của bài post
            setPosts(prev =>
              prev.map(p => (p.id === idNew ? { ...p, likes: likeNew } : p))
            );
            refetImageAndLike()
          }
        }catch(e){
          console.log(e)
        }
    }catch(e){
      console.log(e)
    }
  }

  const onRefresh = async () => {
  try {
    setRefreshing(true);

    // reset search / category nếu muốn

    await refetData(); // gọi lại API
  } catch (error) {
    console.log("Refresh error:", error);
  } finally {
    setRefreshing(false);
  }
};
  
// ✅ HÀM UPDATE POST
  const updatePost = async (postId: number, payload: Partial<any>) => {
    // setPosts(prev =>
    //   prev.map(p =>
    //     p.id === postId ? { ...p, ...payload } : p
    //   )
    // );

    const dataLast = payload?.comments?.[payload?.comments?.length - 1]
    let idTam = dataLast?.id
    setPosts(prev => 
      prev.map(p => 
        p.id === postId 
        ? {...p, comments: [...p.comments, {
          id: idTam,
          id_post: postId,
          image_user: dataLast?.image_user,
          text: dataLast?.text,
          user: dataLast?.user,
          isTemp: dataLast?.isTemp
        }]}
        : p
      )
    )

    const res = await addComment({description: dataLast?.text, post_id: postId})

    if(res?.success){
      const dataContent = res?.content

      setPosts(prev => 
        prev.map(p => 
          p.id === postId
          ? {
            ...p,
            comments: p.comments.map(
              c => 
                c.id === idTam
              ? {...dataContent, isTemp: false}
              : c
            )
          }
          :
          p
        )
      )
    }else{
      setPosts(prev => 
        prev.map(p => 
          p.id === postId
          ? {
            ...p,
            comments: p.comments.filter(x => x.id !== idTam)
          }
          : p
        )
      )
    }
  };
  return (
    <View>
       
      {activeTab == 'post' && (
        <FlatList
      // data={filteredData}
      data={postData}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <PostCard post={item} setLike={() => checkLikeAdd(item.id)} onUpdate={updatePost} />}
      ListHeaderComponent={renderHeader}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#1877F2"
        />
      }
    />
    )}
  {activeTab === 'image' && (
    <FlatList
      // data={filteredData}
      data={imageData}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({item}) => {

    return (
      <SelectableImageItem
        id={item.id}
        image={item.image}
      />
    );
  }}
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: 'center',
                    gap: 16,
                    marginVertical: 16
                }}
                contentContainerStyle={{ // Căn chỉnh khung hình điện thoại
                    paddingBottom: 100
                }}
      ListHeaderComponent={renderHeader}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#1877F2"
        />
      }
      
    />
  )}

  {activeTab === "video" && (
    <View>
      {/* Cover */}
      <Image
        source={{ uri: "https://picsum.photos/800/500" }}
        style={styles.cover}
      />
    {/* {user.image} email={user.email} name={user.fullname} */}
      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        <Image
          source={{ uri: user.image }}
          style={styles.avatar}
        />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{user.fullname}</Text>
        <Text style={styles.bio}>{user.email} 💙</Text>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <StatItem value={PostTolta} label="Article" />
        <StatItem value={ImageTolta} label="Image Total" />
        <StatItem value={likeTolta} label="Like Total" />
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <ActionButton text="Chỉnh sửa trang cá nhân" />
        <ActionButton text="Logout" primary />
      </View>

      {/* Tabs */}
      <View style={[styles.tabs]}>
  <Tab
    text="Article"
    active={activeTab === "post"}
    onPress={() => setActiveTab("post")}
  />
  <Tab
    text="Image"
    active={activeTab === "image"}
    onPress={() => setActiveTab("image")}
  />
  <Tab
    text="Info"
    active={activeTab === "video"}
    onPress={() => setActiveTab("video")}
  />
</View>
    <PersonalInfoScreen />
    </View>
    
  )}

    </View>
    
  );
}

const styles = StyleSheet.create({
  cover: {
    width: "100%",
    height: 220,
  },
  avatarWrapper: {
    alignItems: "center",
    marginTop: -60,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#fff",
  },
  info: {
    alignItems: "center",
    marginTop: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
  bio: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 16,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontWeight: "bold",
    fontSize: 16,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginBottom: 10,
  },
  actionBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#e4e6eb",
  },
  primaryBtn: {
    backgroundColor: "#1877F2",
  },
  actionText: {
    fontWeight: "600",
  },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 10,
  },
  tab: {
    paddingVertical: 6,
  },
  tabText: {
    fontSize: 14,
    color: "#666",
  },
  activeTab: {
    color: "#1877F2",
    fontWeight: "bold",
  },
});
