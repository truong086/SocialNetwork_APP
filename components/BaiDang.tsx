import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useAuth } from "@/src/context/AuthContext";
import { Post } from "@/type";
import dayjs from 'dayjs';
import { useWindowDimensions } from "react-native";
import RenderHTML from "react-native-render-html";
import { DarkTheme } from "../theme/theme";
import CommentModal from "./CommentModal";
import LikeButton from "./LikeButton";
import PostImages from "./PostImages";
import VideoPost from "./VideoPost";
interface Props {
  post: Post;
  setLike?: (value : number) => void;
  onUpdate: (id: number, data: Partial<Post>) => void;
}

export default function PostCard({ post, setLike, onUpdate }: Props) {
  const [showComment, setShowComment] = useState(false);
  const theme = DarkTheme;

  const formatDateTime = (value: string) => {
    return dayjs(value).format('DD/MM/YYYY HH:mm');
  };
  const { width } = useWindowDimensions();

  const {user} = useAuth();

//   const connectionRef = useRef<signalR.HubConnection | null>(null);

// if (!connectionRef.current) {
//   connectionRef.current = new signalR.HubConnectionBuilder()
//     .withUrl("http://172.20.10.3:5238/commentHub")
//     .withAutomaticReconnect()
//     .build();
// }
//   useEffect(() => {
//   let isMounted = true;
//   const connection = connectionRef.current;

//   const startConnection = async () => {
//     if (!connection) return;

//     if (connection.state === signalR.HubConnectionState.Disconnected) {
//       try {
//         await connection.start();
//         if (isMounted) {
//           await connection.invoke("JoinPost", post.id.toString());
//         }
//       } catch (err) {
//         console.log("SignalR start error", err);
//       }
//     }
//   };

//   startConnection();

//   return () => {
//     isMounted = false;

//     if (
//       connection &&
//       connection.state === signalR.HubConnectionState.Connected
//     ) {
//       connection.stop();
//     }
//   };
// }, [post.id]);

  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <Image source={{ uri: post.avatar }} style={styles.avatar} />

        <View style={{ flex: 1 }}>
          <Text style={[styles.name, { color: theme.text }]}>
            {post.name}
          </Text>
          <Text style={styles.time}>{formatDateTime(post.time)}</Text>
        </View>

        <Ionicons name="ellipsis-horizontal" size={20} color="#999" />
      </View>

      {/* ===== CONTENT ===== */}
      {!!post.content && (
        // <Text style={[styles.content, { color: theme.text }]}>
        //   {post.content}
        // </Text>
        <RenderHTML
    contentWidth={width - 32}
    source={{ html: post.content }}
    ignoredDomTags={["img"]}
    baseStyle={{
      color: theme.text,
      fontSize: 15,
      lineHeight: 22,
      marginLeft: 15,
      marginTop: 5
    }}
    
  />
      )}

      {/* ===== MEDIA ===== */}
      {post.images?.length ? (
        <PostImages images={post.images} />
      ) : post.video ? (
        <VideoPost uri={post.video} />
      ) : null}

      {/* ===== ACTION BAR ===== */}
      <View style={styles.actions}>
        {/* LIKE */}
        <View style={styles.actionItem}>
          <LikeButton checkLike={post.isUserLike} setLikes={setLike} />
          <Text style={styles.count}>{post.likes ?? 0}</Text>
        </View>

        {/* COMMENT */}
        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => setShowComment(true)}
        >
          <Ionicons name="chatbubble-outline" size={22} color="#999" />
          <Text style={styles.actionText}>
            {post.comments?.length ?? 0}
          </Text>
        </TouchableOpacity>

        {/* SHARE */}
        <TouchableOpacity style={styles.actionItem}>
          <Ionicons name="share-social-outline" size={22} color="#999" />
        </TouchableOpacity>
      </View>

      {/* ===== COMMENT MODAL ===== */}
      <CommentModal
  visible={showComment}
  comments={post.comments || []}
  onClose={() => setShowComment(false)}
  onSend={(text) => {
    onUpdate(post.id, {
      comments: [
        ...(post.comments || []),
        {
          id: Date.now(),
          user: user?.fullname,
          image_user: user?.image,
          text,
          isTemp: true
        },
      ],
    });
  }}
/>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 999,
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  time: {
    fontSize: 12,
    color: "#999",
  },
  content: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 20,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#333",
    paddingTop: 10,
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionText: {
    marginLeft: 6,
    color: "#999",
  },
  count: {
    marginLeft: 6,
    color: "#999",
  },
});
