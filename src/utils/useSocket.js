import { useEffect, useRef, useState } from "react";
import io from "socket.io-client";
import { useDispatch } from "react-redux";
import { setPage } from "../redux/slices/pageSlice";

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || "http://localhost:4000";

export default function useSocket(pageId) {
  const socketRef = useRef(null);
  const dispatch = useDispatch();
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!pageId) return;

    // Initialize socket
    const socket = io(SOCKET_URL, { transports: ["websocket"] });
    socketRef.current = socket;

    socket.on("connect", () => {
      setIsConnected(true);
      console.log("Socket connected:", socket.id);
      socket.emit("joinPage", pageId);
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
      console.log("Socket disconnected");
    });

    // Listen for page updates
    socket.on("pageUpdated", (blocks) => {
      dispatch(setPage({ blocks }));
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [dispatch, pageId]);

  // Safe emit function
  const emitPageUpdate = (blocks) => {
    if (socketRef.current && isConnected && pageId) {
      socketRef.current.emit("updatePage", { pageId, blocks });
    }
  };

  return { socket: socketRef.current, isConnected, emitPageUpdate };
}
