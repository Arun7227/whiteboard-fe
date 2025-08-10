import React, { useEffect, useState } from "react";
import { createStudent } from "../../../api/students";
import { getAllClasses } from "../../../api/classes";
import type { ClassResponse } from "../../../api/types";

interface CreateStudentFormProps {
  onSuccess: () => void;
}

const CreateStudentForm: React.FC<CreateStudentFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    section: "",
    classRoomId: "", 
  });

  const [classes, setClasses] = useState<ClassResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createStudent(formData);
      setFormData({ name: "", email: "", section: "", classRoomId: "" });
      onSuccess();
    } catch (error) {
      console.error("Error creating student:", error);
    }
  };

  const fetchClasses = async () => {
    try {
      const data = await getAllClasses();
      setClasses(data);
    } catch (err) {
      console.error("Error fetching classes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses(); 
  }, []);

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border px-4 py-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border px-4 py-2 rounded"
          required
        />
        <input
          type="text"
          name="section"
          placeholder="Section"
          value={formData.section}
          onChange={handleChange}
          className="border px-4 py-2 rounded"
        />
        <select
          name="classRoomId"
          value={formData.classRoomId}
          onChange={handleChange}
          className="border px-4 py-2 rounded"
          required
        >
          <option value="">
            {loading ? "Loading classes..." : "Select Class"}
          </option>
          {classes.map((cls) => (
            <option key={cls._id} value={cls._id}>
              {cls.name}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        Create Student
      </button>
    </form>
  );
};

export default CreateStudentForm;
