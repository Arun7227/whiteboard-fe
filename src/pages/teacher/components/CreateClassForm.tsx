import React, { useState } from "react";
import { createClass } from "../../../api/classes";
type createClassFormProps={
    onSuccess: () => void 
}
const CreateClassForm = ({ onSuccess }:createClassFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    description: "",
  });

  const handleChange = (e:any) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    try {
      await createClass(formData);
      setFormData({ name: "", subject: "", description: "" });
      onSuccess(); 
    } catch (error) {
      console.error("Error creating class:", error);
    }
  };

return (
  <form onSubmit={handleSubmit} className="mb-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <input
        type="text"
        name="name"
        placeholder="Class Name"
        value={formData.name}
        onChange={handleChange}
        className="border px-4 py-2 rounded"
        required
      />
      <input
        type="text"
        name="subject"
        placeholder="Subject"
        value={formData.subject}
        onChange={handleChange}
        className="border px-4 py-2 rounded"
        required
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        className="border px-4 py-2 rounded"
        required
      />
    </div>
    <button
      type="submit"
      className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
    >
      Create Class
    </button>
  </form>
);

};

export default CreateClassForm;
