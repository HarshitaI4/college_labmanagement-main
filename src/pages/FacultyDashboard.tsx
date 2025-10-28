import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface Student {
  _id: string;
  name: string;
  email: string;
  rollNo: string;
  labs?: Lab[];
}

interface Lab {
  _id: string;
  name: string;
  code: string;
  totalExperiments: number;
  experiments?: Experiment[];
}

interface Experiment {
  title: string;
  description: string;
  keypoints: string;
  viva: string;
}

const FacultyDashboard = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [labs, setLabs] = useState<Lab[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const token = localStorage.getItem("token");

    const fetchStudents = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/labs/students", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setStudents(data);
      } catch (err: any) {
        toast({
          title: "Error",
          description: "Failed to load students",
          variant: "destructive",
        });
      }
    };

    const fetchLabs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/labs/faculty", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setLabs(data);
      } catch (err: any) {
        toast({
          title: "Error",
          description: "Failed to load labs",
          variant: "destructive",
        });
      }
    };

    fetchStudents();
    fetchLabs();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Faculty Dashboard</h1>

      <section>
        <h2 className="text-xl font-semibold mb-2">Your Labs</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {labs.length > 0 ? (
            labs.map((lab) => (
              <Card key={lab._id} className="p-4">
                <h3 className="font-bold">
                  {lab.name} ({lab.code})
                </h3>
                <p>Total Experiments: {lab.totalExperiments}</p>
                <ul className="mt-2 list-disc pl-5">
                  {lab.experiments?.map((exp, idx) => (
                    <li key={idx}>
                      <strong>{exp.title}:</strong> {exp.description} <br />
                      <em>Keypoints:</em> {exp.keypoints} | <em>Viva:</em> {exp.viva}
                    </li>
                  ))}
                </ul>
              </Card>
            ))
          ) : (
            <p>No labs assigned yet.</p>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Students</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {students.length > 0 ? (
            students.map((student) => (
              <Card key={student._id} className="p-4">
                <h3 className="font-bold">
                  {student.name} ({student.rollNo})
                </h3>
                <p>Email: {student.email}</p>
              </Card>
            ))
          ) : (
            <p>No students found.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default FacultyDashboard;
