interface CustomInputProps {
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    label: string;
    secureTextEntry?: boolean;
    keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
}

interface CustomButtonProps {
    onPress?: () => void;
    title?: string;
    style?: string;
    leftIcon?: React.ReactNode;
    textStyle?: string;
    isLoading?: boolean;
}

interface CustomImage {
    onPress?: () => void;
    images?: Array;
    removeImage?: () => void;
}

interface CustomImageOne {
    onPress?: () => void;
    images?: ImagePickerAsset | null;
    removeImage?: () => void;
}

export interface User extends Models.Document {
    id: number;
    username: string;
    email: string;
    fullname: string;
    image: string;
    role: string;
    token: string;
}


interface TabBarIconProps {
    focused: boolean;
    icon: ImageSourcePropType;
    title: string;
}

interface postData {
    images: any[];
    title: string;
    description: string;
    isBackground: boolean;
    category_id: number;
}
export interface Category extends Models.Document {
    name: string;
    description: string;
    onClickData?: (value : number) => void;
}

interface TextLayer {
  id: string;
  html: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
}


interface TextItem {
  id: number;
  html: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

export interface Comment {
  id: number;
  user: string;
  text: string;
  isTemp: boolean;
  image_user?: string;
  id_post: number | null;
}

export interface Post {
  id: number;
  name: string;
  avatar: string;
  time: string;
  content: string;
  images?: string[];
  video?: string;
  likes?: number;
  comments?: Comment[];
  isUserLike?: boolean;
}


export interface TypeAllSelected<T> {
  selected: T | null;
  setSelected: (value : T) => void;
}

export interface Nation {
  label: string;
  value: string;
}