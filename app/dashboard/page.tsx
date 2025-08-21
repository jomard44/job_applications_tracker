"use client";
import { supabase } from "@/supabase/client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    const { data, error } = await supabase.from("jobs").select("*");

    if (error) {
      setError(error.message);
    } else {
      setJobs(data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>company</th>
            <th>job title</th>
            <th>link</th>
            <th>scheduled to interview</th>
            <th>interview date</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>{job.company}</td>
              <td>{job.title}</td>
              <td>{job.link}</td>
              <td>{job.scheduled_to_interview}</td>
              <td>{job.interview_date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
