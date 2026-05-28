import PostCard from "@/components/BaiDang";
import CategoryShow from "@/components/categoryShow";
import FormVietStatus from "@/components/FormVietStatus";
import HomeHeader from "@/components/HomeHeader";
import { connection } from "@/Hub/notificationService";
import { getCategory } from "@/Service/categoryAPI";
import { addComment, addLikes, addPostData, findAllPost } from "@/Service/postAPI";
import useFetch from "@/Service/userFetch";
import { useAuth } from "@/src/context/AuthContext";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";

export default function Index() {
  // const [texts, setTexts] = useState<string[]>([]);

  const {user} = useAuth()
  const [categoryId, setCategoryId] = useState(0)
  const [categoryIdStatus, setCategoryIdStatus] = useState(0)
  const [categoryIdTest, setCategoryIdTest] = useState(0)
  const [search, setSearch] = useState('')
  const [refreshing, setRefreshing] = useState(false);
  const [posts, setPosts] = useState<any | []>([]);
  const {category} = useLocalSearchParams<{category?: string}>()
  const [status, setStatus] = useState("")
  const [openStatus, setOpenStatus] = useState(false);
  const [idTamData, setIdTam] = useState<any>(0)
  const tempIdRef = useRef<number | null>(null);

  const categoryFomatNumger = category ? Number(category) : 0

  useEffect(() => {
    // console.log("Id param: ", category)
    setCategoryId(categoryFomatNumger)
  }, [categoryFomatNumger])
  const {
      data: test,
      loading: testLoading,
      error: testError,
      refetch: refetData,
      reset,
      setData
    } = useFetch(() => findAllPost({
      categoryId: categoryId,
      search: search
    }))

    useEffect(() => {
      setPosts(test?.content?.data || [])
      // console.log("Data Test: ", JSON.stringify(test?.content?.data, null, 2))
    }, [test])

    useEffect(() => {
      const refetDataPost = async () => {
        await refetData()
        setPosts(test?.content?.data || [])
        // console.log("Data Test: ", JSON.stringify(test?.content?.data, null, 2))
      }
      refetDataPost() 
    }, [categoryId])

    useEffect(() => {
      const setTimeOutDataSearch = setTimeout( async() => {
        await refetData()
      }, 500)

      return () => clearTimeout(setTimeOutDataSearch)

    }, [search])

    const {
      data: findAllCategory,
      loading: categoryLoading,
      error: categoryError
    } = useFetch(() => getCategory())

    const filterData: ({id: string; name: string})[] = findAllCategory 
           ? [{id: 0, name: 'All'}, ...findAllCategory]
           : [{id: 0, name: 'All'}]
    
    // console.log("Data: ", JSON.stringify(test, null, 2))
    // console.log("Data: ", JSON.stringify(filterData, null, 2))
    // const dataPost = test?.content?.data || []
  const POSTS = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    time: "5 phút trước",
    content: "Cuối tuần đi biển chill ghê 🌊😎",
    images: [
      "https://picsum.photos/id/1018/600/400",
      "https://picsum.photos/id/1015/600/400",
      "https://picsum.photos/id/1016/600/400",
      "https://tse3.mm.bing.net/th/id/OIP.iiWaPkoFtErb9qr0SymGaAHaEY?pid=Api&P=0&h=220",
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2022/8/23/1084256/295497942_2922294937.jpg",
      "https://khoinguonsangtao.vn/wp-content/uploads/2022/08/anh-que-huong-mien-tay-yen-binh.jpg"
      
    ],
    likes: 120,
    comments: [
      { id: 1, user: "Trần Thị B", text: "Đẹp quá 😍" },
      { id: 2, user: "Lê Văn C", text: "Cho xin địa điểm với" },
    ],
  },
  {
    id: 2,
    name: "Phạm Minh D",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    time: "1 giờ trước",
    content: "Video này quay bằng điện thoại mà nét ghê 📹🔥",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    likes: 356,
    comments: [
      { id: 1, user: "Hoàng Yến", text: "Quá đỉnh luôn" },
    ],
  },
  {
    id: 3,
    name: "Nguyễn Thị Lan",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    time: "3 giờ trước",
    content: "Chỉ đăng trạng thái thôi không có ảnh 🤍",
    likes: 42,
    comments: [],
  },
  {
    id: 4,
    name: "Trần Văn B",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    time: "Hôm qua",
    content: "Album du lịch Đà Lạt 🌄🌸",
    images: [
      "https://picsum.photos/id/1043/600/400",
      "https://picsum.photos/id/1050/600/400",
      "https://picsum.photos/id/1057/600/400",
    ],
    likes: 102,
    comments: [
      { id: 1, user: "Lê Văn C", text: "Đà Lạt lúc nào cũng đẹp 😍" },
    ],
  },
];

const checkAddLike = async (id : number) => {
  try{
    const res = await addLikes({id: id})

    // console.log("Likes: ", res)
    const success = res?.success || false
    const idNew = res?.content?.postId
    const likeNew = res?.content?.totalLike
    if(success){
      // test.map(p => p.id === idNew ? {...p, likes: likeNew} : p)
      // Đặt lại dữ liệu like của bài post
      setPosts(prev =>
        prev.map(p => (p.id === idNew ? { ...p, likes: likeNew } : p))
      );
    }
  }catch(e){
    console.log(e)
  }
}

// Hàm load lại dữ liệu khi vuốt xuống ở trên cùng để load lại data
const onRefresh = async () => {
  try {
    setRefreshing(true);

    // reset search / category nếu muốn
    setSearch('');
    setCategoryId(0);
    setCategoryIdTest(0)

    await refetData(); // gọi lại API
  } catch (error) {
    console.log("Refresh error:", error);
  } finally {
    setRefreshing(false);
  }
};
const ListHeader = () => (
  <View>
    {/* <HomeHeader
      value={search}
      onChangeText={setSearch}
      online={true}
      avatar={user.image}
    /> */}
    <CategoryShow
      categoryList={filterData}
      clickCategory={setCategoryIdTest}
    />
  </View>
);

// ✅ HÀM UPDATE POST
  const updatePost = async (postId: number, payload: Partial<any>) => {
    // Lấy ra phần tử cuối cùng trong mảng cách 1
    // const dataLast = payload?.comments?.[payload?.comments.length - 1]
    
    // Lấy ra phần tử cuối cùng trong mảng cách 2
    const dataLast = payload?.comments?.at(-1)
    
    let idTam = dataLast?.id
    setIdTam(parseInt(idTam))
    tempIdRef.current = idTam
    console.log("Data Last: ", dataLast)
    // console.log("Data idTam: ", idTam)
    console.log("Data idTam Data: ", idTamData)
    setPosts(prev =>
      prev.map(p =>
        p.id === postId ? { ...p, comments: [...p.comments, {
          id: tempIdRef.current,
          id_post: postId,
          image_user: dataLast?.image_user,
          text: dataLast?.text,
          user: dataLast?.user,
          isTemp: dataLast?.isTemp
        }] } : p
      )
    );

    const res = await addComment({description: dataLast?.text, post_id: postId})
    console.log("Data: ", res)
    if(res?.success){
      const realComment = res?.content

      // setPosts(prev => 
      //   prev.map(p => 
      //     p.id === postId
      //       ? {
      //         ...p,
      //         comments: p.comments.map(c => 
      //           c.id === idTam
      //           ? {...realComment, isTemp: false}
      //           : c
      //         )
      //       } 
      //       : p
      //   )
      // )

      // setPosts(prev =>
      //   prev.map(p =>
      //     p.id === postId
      //       ? {
      //           ...p,
      //           comments: p.comments.map(c =>
      //             c.id === idTam
      //               ? { ...c, ...realComment, isTemp: false }
      //               : c
      //           )
      //         }
      //       : p
      //   )
      // );
    }else {
      setPosts(prev => 
        prev.map(p => 
          p.id === postId
          ? {
            ...p,
            comments: p.comments.filter(c => c.id !== tempIdRef.current)
          }
          : p
        )
      )
    }
    // setPosts(prev =>
    //   prev.map(p =>
    //     p.id === postId ? { ...p, ...payload } : p
    //   )
    // );

    
  };

  const addPost = async () => {
    if(status.trim() === "")
      return

    if(categoryIdStatus === 0)
      return Alert.alert("Thông báo", "Category null")

    const postData = {
      images: [],
      category_id: categoryId,
      description: status,
      isBackground: false,
      title: "Add"
    }
              const res = await addPostData({data: postData})
              // console.log("Post Add: ", res)
              Alert.alert("Thông báo", "Success")
  }

  const handleReceiveComment = (comment : any) => {
    console.log("Post Data s: ", tempIdRef.current)
    console.log("Comment: ", comment)
  // setPosts(prev =>
  //   prev.map(p =>
  //     p.id === comment.id_post
  //       ? {
  //           ...p,
  //           comments: p.comments.map(c =>
  //             c.id === tempIdRef.current
  //               ? { ...comment, isTemp: false }
  //               : c
  //           )
  //         }
  //       : p
  //   )
  // );

  setPosts(prev => 
        prev.map(p => 
          p.id === comment.id_post
          ? {
            ...p,
            comments: p.comments.filter(c => c.id !== tempIdRef.current)
          }
          : p
        )
      )
          setPosts(prev => 
        prev.map(p => 
          p.id === comment.id_post
            ? {
              ...p,
              comments: [...p.comments, {
                id: comment?.id,
                id_post: comment?.id_post,
                image_user: comment?.image_user,
                text: comment?.text,
                user: comment?.user,
                isTemp: false
              }]
            } 
            : p
        )
      )

  tempIdRef.current = null; // reset SAU khi replace
};
  useEffect(() => {
  if (connection.state === "Connected") {
    posts.forEach(p => {
      connection.invoke("JoinPost", p.id.toString());
    });
  }
}, [posts]);

  useEffect(() => {
     const startConnection = async () => {
      if (connection.state === "Disconnected") {
        await connection.start();
        console.log("✅ SignalR connected");
      }
       // 🔥 JOIN TẤT CẢ POST ĐANG HIỂN THỊ
      // posts.forEach(p => {
      //   connection.invoke("JoinPost", p.id.toString());
      // });

      // connection.on("ReceiveComment", (comment) => {
      //   console.log("🔥 ReceiveComment:", comment);

      // //   setPosts(prev =>{ 
      // //     const check = prev.map(p => 
      // //       p.id === comment.id_post
      // //         ? {
      // //           ...p,
      // //           comments: p.comments.map(c => 
      // //             console.log("Id New ", tempIdRef.current, ", Id Old ", c.id)
      // //             // c.id === tempIdRef.current
      // //             // ? {...comment, isTemp: false}
      // //             // : c
      // //           )
      // //         } 
      // //         : p
      // //       )

      // //       const postUpdated = check.find(p => p.id === comment.id_post);
      // //       const isAdded = postUpdated?.comments.some(c => c.id === comment.id);

      // //       console.log("✅ Comment added:", postUpdated);

      // //       return check;
      // // })

      

      //   setPosts(prev => 
      //   prev.map(p => 
      //     p.id === comment.id_post
      //       ? {
      //         ...p,
      //         comments: [...p.comments, {
      //           id: comment?.id,
      //           id_post: comment?.id_post,
      //           image_user: comment?.image_user,
      //           text: comment?.text,
      //           user: comment?.user,
      //           isTemp: false
      //         }]
      //       } 
      //       : p
      //   )
      // )
      //   // update UI luôn tại đây
        
      // });

      connection.on("ReceiveComment", handleReceiveComment)
     }

       startConnection();

  return () => {
    connection.off("ReceiveComment");
  };
    
}, []);
  return (
    <View style={styles.container}>
      <HomeHeader
      value={search}
      onChangeText={setSearch}
      online={true}
      avatar={user.image}
    />

    <FormVietStatus
      status={status}
      openStatus={openStatus}
      setOpenStatus={setOpenStatus}
      setStatus={setStatus}
      addPost={addPost}
      setCategoryIdStatus={setCategoryIdStatus}
      findAllCategory={findAllCategory}
    />

    <View>
    {/* <HomeHeader
      value={search}
      onChangeText={setSearch}
      online={true}
      avatar={user.image}
    /> */}
    <CategoryShow
      categoryList={filterData}
      clickCategory={setCategoryIdTest}
    />
  </View>
    
{/* <View><Text>{status}</Text></View> */}
    <FlatList
    data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostCard post={item} setLike={() => checkAddLike(item.id)} onUpdate={updatePost} />}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        // ListHeaderComponent={ListHeader}
        ListEmptyComponent={() => !testLoading && <Text>No Results</Text>}
        refreshControl={ // vuốt xuống ở trên cùng để load lại data
          <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={["#1877F2"]}        // Android
      tintColor="#1877F2"         // iOS
      title="Đang tải bài viết..." // iOS
    />
        }
         />
      {/* {posts && posts.length > 0 && (
        
  <FlatList
    data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostCard post={item} setLike={() => checkAddLike(item.id)} />}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={ListHeader}
        refreshControl={ // vuốt xuống ở trên cùng để load lại data
          <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={["#1877F2"]}        // Android
      tintColor="#1877F2"         // iOS
      title="Đang tải bài viết..." // iOS
    />
        }
         />)} */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 12,
    paddingBottom: 110
  },
  fakeInput: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 25,
    marginBottom: 10,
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
    flex: 1,
    fontSize: 16,
    textAlignVertical: "top",
  },
});