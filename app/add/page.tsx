"use client";
import { supabase } from "@/supabase/client";
import { useState } from "react";

export default function AddData() {
  const [formData, setFormData] = useState({
    company: "",
    title: "",
    link: "",
    scheduled_to_interview: "",
    interview_date: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { data, error } = await supabase.from("jobs").insert([formData]);

    if (error) {
      console.error("Error while submitting data:", error.message);
    } else {
      console.log("Inserted:", data);
      
      setFormData({
        company: "",
        title: "",
        link: "",
        scheduled_to_interview: "",
        interview_date: "",
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form
      className="flex flex-col items-baseline justify-center w-full bg-black/70 text-white gap-4 pt-10 p-4"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="company"
        placeholder="Company Name"
        value={formData.company}
        onChange={handleChange}
        className="bg-white text-black text-xl w-full p-2 rounded"
      />
      <input
        type="text"
        name="title"
        placeholder="Job Title"
        value={formData.title}
        onChange={handleChange}
        className="bg-white text-black text-xl w-full p-2 rounded"
      />
      <input
        type="text"
        name="link"
        placeholder="Link"
        value={formData.link}
        onChange={handleChange}
        className="bg-white text-black text-xl w-full p-2 rounded"
      />
      <input
        type="text"
        name="scheduled_to_interview"
        placeholder="Scheduled for an interview"
        value={formData.scheduled_to_interview}
        onChange={handleChange}
        className="bg-white text-black text-xl w-full p-2 rounded"
      />
      <input
        type="date"
        name="interview_date"
        placeholder="Interview date"
        value={formData.interview_date}
        onChange={handleChange}
        className="bg-white text-black text-xl w-full p-2 rounded"
      />

      <button
        className="bg-red-500 text-2xl text-white w-full border-4 rounded p-2 hover:bg-red-600"
        type="submit"
      >
        Submit
      </button>
    </form>
  );
}
