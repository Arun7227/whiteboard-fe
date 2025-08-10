import React, { useEffect, useState } from "react";
import type { SessionResponse } from "../../api/types";
import SessionForm from "./components/CreateSessions";
import { getAllSessions } from "../../api/sessions";
import { useNavigate } from "react-router-dom";

const Sessions = () => {
  const [sessions, setSessions] = useState<SessionResponse[]>([]);
 const navigate=useNavigate()
  const fetchData = async () => {
    try {
      const response = await getAllSessions();
      setSessions(response);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };
   const handleJoinSession=(e)=>{
    e.preventDefault()
    let code:string=e.target.value
       navigate(`/${code}/whiteboard`)
   }
   const handleViewAttendance=(e)=>{
    e.preventDefault()
    let code:string=e.target.value
       navigate(`/${code}/viewattendance`)
   }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="mt-4">
      <h2 className="text-2xl font-semibold mb-4">Active Sessions</h2>

      <SessionForm onSuccess={fetchData} />

      <table className="w-full border border-gray-300 mt-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">Class Name</th>
            <th className="border px-4 py-2 text-left">Code</th>
            <th className="border px-4 py-2 text-left">Start Time</th>
            <th className="border px-4 py-2 text-left">End Time</th>
            <th className="border px-4 py-2 text-left">Status</th>
            <th className="border px-4 py-2 text-left">Archived</th>
            <th className="border px-4 py-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => {
            const isActive = !session.endTime;
            return (
              <tr key={session._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{session.classroomId?.name ?? "NA"}</td>
                <td className="border px-4 py-2">{session.code}</td>
                <td className="border px-4 py-2">
                  {session.startTime ? new Date(session.startTime).toLocaleString() : "NA"}
                </td>
                <td className="border px-4 py-2">
                  {session.endTime ? new Date(session.endTime).toLocaleString() : "NA"}
                </td>
                <td className="border px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded text-white ${
                      isActive ? "bg-green-600" : "bg-red-600"
                    }`}
                  >
                    {isActive ? "Active" : "Ended"}
                  </span>
                </td>
                <td className="border px-4 py-2">{session.isArchived ? "Yes" : "No"}</td>
                <td className="border px-4 py-2">
                    {session.endTime ? "":<button value={session.code} onClick={handleJoinSession} className={`bg-green-600 py-1 px-3 text-white cursor-pointer mr-4`}>Join</button>}
                     <button value={session._id} disabled={session.endTime ? false : true}  onClick={handleViewAttendance} className={`${session.endTime ? "bg-blue-600":"bg-blue-400"} py-1 px-3 text-white cursor-pointer`}>View Attendance</button>
                    </td>

              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(Sessions);
