import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GraduationCap, Users, BookOpen, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <GraduationCap className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">
              College Lab Management System
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Streamline Your Lab Experiments & Learning
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            A comprehensive platform for managing lab experiments, learning
            materials, student performance, and doubt resolution.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
            >
              <Link to="/student-login">
                <Users className="mr-2 h-5 w-5" />
                Student Login
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/faculty-login">
                <BookOpen className="mr-2 h-5 w-5" />
                Faculty Login
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Learning Materials</h3>
            <p className="text-muted-foreground">
              Access experiment content, key points, and viva questions
              organized by year and semester.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Doubt Resolution</h3>
            <p className="text-muted-foreground">
              Students can submit doubts with attachments, and faculty can
              respond and track resolution status.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              Performance Tracking
            </h3>
            <p className="text-muted-foreground">
              View pass/fail status and progress tracking for each experiment
              and lab course.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Role-Based Access</h3>
            <p className="text-muted-foreground">
              Separate interfaces for students and faculty with appropriate
              access controls.
            </p>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-12 py-4">
        <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
          <p>© 2025 College Lab Management System</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
