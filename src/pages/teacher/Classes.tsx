import React, { useEffect, useState } from "react";
import { getAllClasses } from "../../api/classes";
import CreateClassForm from "./components/CreateClassForm";
import type { ClassResponse } from "../../api/types";

const Classes = () => {
  const [classes, setClasses] = useState<ClassResponse[]>([]);

  const fetchData = async () => {
    try {
      const response = await getAllClasses();
      setClasses(response); 
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="mt-4">
      <h2 className="text-2xl font-semibold mb-4 ">Your Classes</h2>

      <CreateClassForm onSuccess={fetchData} />

      <table className="w-full border border-gray-300 mt-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">Class Name</th>
            <th className="border px-4 py-2 text-left">Subject</th>
            <th className="border px-4 py-2 text-left">Description</th> 
            <th className="border px-4 py-2 text-left">Action</th> 
          </tr>
        </thead>
        <tbody>
          {classes &&classes.length>0&&classes.map((cls) => (
            <tr key={cls._id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{cls.name}</td>
              <td className="border px-4 py-2">{cls.subject}</td>
              <td className="border px-4 py-2">{cls.description}</td>
              <td className="border px-4 py-2"><button className="px-4 py-2 bg-green-600 rounded hover:bg-green-700 transition text-white">view Sessions</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(Classes);
