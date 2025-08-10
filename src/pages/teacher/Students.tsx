import React, { useEffect, useState } from "react";
import CreateStudentForm from "./components/CreateStudentForm";
import type { StudentResponse } from "../../api/types";
import { getAllStudents } from "../../api/students";

const Students = () => {
  const [students, setStudents] = useState<StudentResponse[]>([]);

  const fetchData = async () => {
    try {
      const response = await getAllStudents();
      setStudents(response);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="mt-4">
      <h2 className="text-2xl font-semibold mb-4">Your Students</h2>

      <CreateStudentForm onSuccess={fetchData} />

      <table className="w-full border border-gray-300 mt-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">Name</th>
            <th className="border px-4 py-2 text-left">Email</th>
            <th className="border px-4 py-2 text-left">class</th>
            <th className="border px-4 py-2 text-left">section</th>
          </tr>
        </thead>
        <tbody>
          {students &&students.length > 0 &&
            students.map((student) => (
              <tr key={student?.user._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{student.user.name}</td>
                <td className="border px-4 py-2">{student.user.email}</td>
                <td className="border px-4 py-2">{student.class}</td>
                <td className="border px-4 py-2">{student.section}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(Students);
