import React, { useEffect, useState } from "react";
import { getAllClasses } from "../../../api/classes";
import type { ClassResponse, SessionResponse } from "../../../api/types";
import { createSession } from "../../../api/sessions";

interface SessionFormProps {
  onSuccess: () => void;
}

const SessionForm: React.FC<SessionFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    classroomId: "",
  });

  const [classes, setClasses] = useState<ClassResponse[]>([]);
  const [loading, setLoading] = useState(true);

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

  const handleChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createSession(formData.classroomId);
      setFormData({ classroomId: "" });
      onSuccess();
    } catch (error) {
      console.error("Error starting session:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select
          name="classroomId"
          value={formData.classroomId}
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
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          Start Session
        </button>
      </div>
    </form>
  );
};

export default SessionForm;
