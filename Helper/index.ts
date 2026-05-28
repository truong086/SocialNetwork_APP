export const getFileType = (url: string) => {
  if (url.match(/\.(mp4|mov|m3u8)$/i)) return "video";
  return "image";
};

export const getFileExtension = (url: string) => {
  const match = url.match(/\.(jpg|jpeg|png|webp|mp4|mov|m3u8)/i);
  return match ? match[0] : ".jpg";
};

// export default {getFileType, getFileExtension}