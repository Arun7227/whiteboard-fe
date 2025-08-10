import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Excalidraw } from "@excalidraw/excalidraw";
import io from "socket.io-client";
import { AnswerIcon, StopIcon, SubmitIcon } from "../component/SvgIcons"; // Assuming these paths are correct
import { getAuthToken } from "../utils/auth"; // Assuming this path is correct
import { AuthContext } from "../context/AuthContext"; // Assuming this path is correct

const socket = io("http://localhost:3010", {
  auth: { token: getAuthToken() },
});

// ✅ Normalize collaborators so it’s always a Map
const normalizeAppState = (appState = {}) => ({
  ...appState,
  // Ensure collaborators is always a Map, converting from object if needed
  collaborators:
    appState.collaborators instanceof Map
      ? appState.collaborators
      : new Map(Object.entries(appState.collaborators || {})),
});

export default function SessionBoard() {
  const excalidrawAPIRef = useRef(null);
  const auth = useContext(AuthContext);
  const user = auth?.user;
  const { sessionCode: paramCode } = useParams();
  const navigate=useNavigate()
  const [sessionCode, setSessionCode] = useState(
    () => paramCode || localStorage.getItem("sessionCode") || ""
  );
  const [canDraw, setCanDraw] = useState(false);
  const [isTeacher] = useState(user?.role === "Teacher");
  const [drawPhase, setDrawPhase] = useState(false);
  const [sessionJoined, setSessionJoined] = useState(false);
  const [notification, setNotification] = useState("");
const [isExcalidrawReady, setExcalidrawReady] = useState(false);

  const canDrawRef = useRef(canDraw);
  const drawPhaseRef = useRef(drawPhase);

  useEffect(() => {
    canDrawRef.current = canDraw;
  }, [canDraw]);

  useEffect(() => {
    drawPhaseRef.current = drawPhase;
  }, [drawPhase]);

  useEffect(() => {
    if (sessionCode) localStorage.setItem("sessionCode", sessionCode);
  }, [sessionCode]);

  useEffect(() => {
    if (!sessionCode) return;

    socket.emit("joinSession", { code: sessionCode });

    const handleCanvasState = (initialState) => {
      excalidrawAPIRef.current?.updateScene({
        ...initialState,
        appState: normalizeAppState(initialState.appState),
      });
      setSessionJoined(true);
    };

    const handleDrawingUpdate = (canvasData) => {
      // console.log("Received drawing update:", canvasData);
      // console.log(excalidrawAPIRef.current)

      if (!canDrawRef.current && !drawPhaseRef.current) {
        excalidrawAPIRef.current?.updateScene({
        elements: canvasData.elements || [],
        appState: normalizeAppState(canvasData.appState || {}),
      });
      }
    };

    const handleDrawPermissionGranted = () => setCanDraw(true);

    const handleDrawPermissionRevoked = () => {
      setCanDraw(false);
      excalidrawAPIRef.current?.updateScene({
        elements: [],
        appState: normalizeAppState({}),
        files: {},
      });
    };

    const handleAnswer = (canvasData) => {
      excalidrawAPIRef.current?.updateScene({
        ...canvasData,
        appState: normalizeAppState(canvasData.appState),
      });
    };

    const handleUserJoined = ({ userName }) => {
      showNotification(`${userName} joined the session`);
    };

    const handleUserLeft = ({ userName }) => {
      showNotification(`${userName} left the session`);
    };
    const changeStudentToViewMode=()=>{
    setCanDraw(false);
    setDrawPhase(false);
    }


    socket.on("canvasState", handleCanvasState);
    socket.on("drawingUpdate", handleDrawingUpdate);
    socket.on("drawPermissionGranted", handleDrawPermissionGranted);
    socket.on("drawPermissionRevoked", handleDrawPermissionRevoked);
    socket.on("answer", handleAnswer);
    socket.on("userJoined", handleUserJoined);
    socket.on("userLeft", handleUserLeft);
    socket.on("answerSubmitted", changeStudentToViewMode);
    socket.on("sessionEnded", handleEndSession);
  

    return () => {
      socket.off("canvasState", handleCanvasState);
      socket.off("drawingUpdate", handleDrawingUpdate);
      socket.off("drawPermissionGranted", handleDrawPermissionGranted);
      socket.off("drawPermissionRevoked", handleDrawPermissionRevoked);
      socket.off("answer", handleAnswer);
      socket.off("userJoined", handleUserJoined);
      socket.off("userLeft", handleUserLeft);
    };
  }, [sessionCode]);

  useEffect(() => {
    const handleUnload = () => {
      if (sessionCode) {
        socket.emit("userDropOf", { code: sessionCode });
        localStorage.removeItem("sessionCode");
      }
    };
    window.addEventListener("beforeunload", handleUnload);
    return () => window.removeEventListener("beforeunload", handleUnload);
  }, [sessionCode]);

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 5000);
  };
    const getCurrentScene = () => {
    if (!excalidrawAPIRef.current) return { elements: [], appState: {}, files: {} };
    const appState = excalidrawAPIRef.current.getAppState();
    return {
      elements: excalidrawAPIRef.current.getSceneElements() || [],
      appState: normalizeAppState(appState),
      files: excalidrawAPIRef.current.getFiles() || {},
    };
  };

  const handleChange = (elements, appState, files) => {
    if (isTeacher || (!isTeacher && canDraw)) {
          const scene = getCurrentScene();
      socket.emit("drawingUpdate", {
        code: sessionCode,
        canvasData: scene,
      });
    }
  };



  const handleAnswer = () => {
    const scene = getCurrentScene();
    socket.emit("answer", { code: sessionCode, canvasData:scene });
    socket.emit("grantDrawPermission", { code: sessionCode });
    setCanDraw(true);
    setDrawPhase(true);
  };

  const handleStop = () => {
    socket.emit("revokeDrawPermission", { code: sessionCode });
    setCanDraw(false);
    setDrawPhase(false);
  };

  const handleSubmit = () => {
    const scene = getCurrentScene();
    socket.emit("submitAnswer", { code: sessionCode, canvasData:scene });
  };
  const handleEndSession=()=>{
    socket.emit('endSession',{code: sessionCode})
     if(isTeacher){
      navigate('/teacher/sessions')
     }else{
            navigate('/')
     }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {notification && (
        <div className="mb-4 bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded shadow">
          {notification}
        </div>
      )}

      <div className="mb-4 flex justify-between">
      <div>  <h2 className="text-2xl font-semibold text-gray-800">Session: {sessionCode}</h2>
        <p className="text-sm text-gray-500">
          Phase: {drawPhase ? "Student Drawing" : "Teacher Drawing"}
        </p>
        </div>
      {isTeacher  && <button onClick={handleEndSession}className="bg-red-700 hover:bg-red-700 text-white px-4 py-2 rounded shadow cursor-pointer">End Session</button>}

      </div>

      <div className="border rounded-lg overflow-hidden shadow-md h-[600px] mb-6">
        <Excalidraw
          excalidrawAPI={(api)=>excalidrawAPIRef.current=api}
          onChange={handleChange}
          viewModeEnabled={!canDraw && !isTeacher}
          // onPointerUpdate={() => setExcalidrawReady(true)}
          // Potentially add theme or other props here if needed
        />
      </div>

      <div className="flex gap-4">
        {isTeacher && sessionJoined &&
        
          (drawPhase ? (
            <button
              onClick={handleStop}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow flex items-center"
            >
              <StopIcon className="mr-2" />
              Stop
            </button>
          ) : (
            <button
              onClick={handleAnswer}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow flex items-center"
            >
              <AnswerIcon className="mr-2" />
              Answer
            </button>
          ))
          }

        {!isTeacher && canDraw && (
          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow flex items-center"
          >
            <SubmitIcon className="mr-2" />
            Submit Answer
          </button>
        )}
      </div>
    </div>
  );
}
