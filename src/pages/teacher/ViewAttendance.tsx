import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSessionAttendance } from "../../api/attendance";

interface AttendanceRecord {
  _id: string;
  sessionId: {
    _id: string;
    code: string;
  };
  user: {
    _id: string;
    name: string;
  };
  joinedAt: string;
  leftAt?: string;
  active: boolean;
  updatedAt: string;
}

const SessionAttendance = () => {
  const { sessionCode: paramCode } = useParams();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);

  const fetchAttendance = async () => {
    try {
      const response = await getSessionAttendance(paramCode as string); // API call with sessionId
      setRecords(response);
    } catch (error) {
      console.error("Error fetching attendance:", error);
    }
  };

  useEffect(() => {
    debugger
    if (paramCode) fetchAttendance();
  }, [paramCode]);

  return (
    <div className="mt-4">
      <h2 className="text-2xl font-semibold mb-4">Session Attendance</h2>

      <table className="w-full border border-gray-300 mt-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">Name</th>
            <th className="border px-4 py-2 text-left">Session Code</th>
            <th className="border px-4 py-2 text-left">Joined At</th>
            <th className="border px-4 py-2 text-left">Left At</th>
            <th className="border px-4 py-2 text-left">Active</th>
            <th className="border px-4 py-2 text-left">Last seen</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record._id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{record.user.name}</td>
              <td className="border px-4 py-2">{record.sessionId.code}</td>
              <td className="border px-4 py-2">
                {new Date(record.joinedAt).toLocaleString()}
              </td>
              <td className="border px-4 py-2">
                {record.leftAt ? new Date(record.leftAt).toLocaleString() : "—"}
              </td>
              <td className="border px-4 py-2">
                <span
                  className={`px-2 py-1 rounded text-white ${
                    record.active ? "bg-green-600" : "bg-red-600"
                  }`}
                >
                  {record.active ? "Active" : "Inactive"}
                </span>
              </td>
              <td className="border px-4 py-2">
                {new Date(record.updatedAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(SessionAttendance);
