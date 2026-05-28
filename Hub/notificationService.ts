import * as signalR from "@microsoft/signalr";

import { getToken } from "@/src/utils/tokenStorage";

const token = async () => {
  const tokens = await getToken()

  return tokens
}
export const connection = new signalR.HubConnectionBuilder()
  .withUrl("http://172.20.10.3:5238/commentHub", {
    accessTokenFactory: () => {
      // nếu có auth
      return `Bearer ${token}`;
    }
  })
  .withAutomaticReconnect()
  .build();
