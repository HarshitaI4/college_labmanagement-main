import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { BookOpen, CheckCircle, XCircle, MessageSquare, LogOut, FlaskConical } from "lucide-react";
import { Link } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const name = localStorage.getItem("name") || "Student";

  const [selectedYear, setSelectedYear] = useState("1");
  const [selectedSemester, setSelectedSemester] = useState("1");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/student-login");
  };

  // Mock data
  const labs = [
    { id: 1, name: "Physics Lab", code: "PHY101", faculty: "Dr. Sarah Johnson", experiments: 8, completed: 5 },
    { id: 2, name: "Chemistry Lab", code: "CHEM101", faculty: "Prof. Michael Chen", experiments: 10, completed: 7 },
    { id: 3, name: "Computer Programming Lab", code: "CSE101", faculty: "Dr. Emily Davis", experiments: 12, completed: 10 },
  ];

  const results = [
    { lab: "Physics Lab", status: "pass" },
    { lab: "Chemistry Lab", status: "pass" },
    { lab: "Computer Programming Lab", status: "fail" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <FlaskConical className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Student Dashboard</h1>
              <p className="text-sm text-muted-foreground">{name}</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Year and Semester Selection */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1st Year</SelectItem>
              <SelectItem value="2">2nd Year</SelectItem>
              <SelectItem value="3">3rd Year</SelectItem>
              <SelectItem value="4">4th Year</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedSemester} onValueChange={setSelectedSemester}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Select Semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Semester 1</SelectItem>
              <SelectItem value="2">Semester 2</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="labs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="labs">
              <BookOpen className="w-4 h-4 mr-2" />
              Labs
            </TabsTrigger>
            <TabsTrigger value="doubts">
              <MessageSquare className="w-4 h-4 mr-2" />
              Doubts
            </TabsTrigger>
            <TabsTrigger value="results">
              <CheckCircle className="w-4 h-4 mr-2" />
              Results
            </TabsTrigger>
          </TabsList>

          {/* Labs Tab */}
          <TabsContent value="labs" className="space-y-4">
            <h2 className="text-2xl font-bold">Your Lab Courses</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {labs.map((lab) => (
                <Card key={lab.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FlaskConical className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="secondary">{lab.code}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{lab.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{lab.faculty}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{lab.completed}/{lab.experiments} Experiments</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                        style={{ width: `${(lab.completed / lab.experiments) * 100}%` }}
                      />
                    </div>
                  </div>
                  <Button className="w-full" variant="outline">
                    View Experiments
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Doubts Tab */}
          <TabsContent value="doubts" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Doubts</h2>
              <Button>
                <MessageSquare className="w-4 h-4 mr-2" />
                Submit New Doubt
              </Button>
            </div>
            <Card className="p-8 text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No doubts submitted yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Click "Submit New Doubt" to ask questions about experiments
              </p>
            </Card>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results" className="space-y-4">
            <h2 className="text-2xl font-bold">Performance Results</h2>
            <div className="grid gap-4">
              {results.map((result, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{result.lab}</h3>
                      <p className="text-sm text-muted-foreground">Year {selectedYear}, Semester {selectedSemester}</p>
                    </div>
                    <div className="text-right">
                      {result.status === "pass" ? (
                        <div className="flex items-center gap-2 text-success">
                          <CheckCircle className="w-6 h-6" />
                          <span className="font-semibold text-lg">PASS</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-destructive">
                          <XCircle className="w-6 h-6" />
                          <span className="font-semibold text-lg">FAIL</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentDashboard;
