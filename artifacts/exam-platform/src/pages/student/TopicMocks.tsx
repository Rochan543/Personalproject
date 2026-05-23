import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

type Topic = {
  id: number;
  topicName: string;
  subjectId: number;
};

type Subject = {
  id: number;
  name: string;
};

export default function TopicMocks() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const [subjectsRes, topicsRes] =
      await Promise.all([
        fetch("http://localhost:8080/api/subjects"),
        fetch("http://localhost:8080/api/topics"),
      ]);

    const subjectsData =
      await subjectsRes.json();

    const topicsData =
      await topicsRes.json();

    setSubjects(subjectsData);
    setTopics(topicsData);
  }

  return (
    <div className="container mx-auto py-8 space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Topic Wise Mock Tests
        </h1>

        <p className="text-muted-foreground">
          Practice topic-wise exams
        </p>
      </div>

      {subjects.map((subject) => {
        const subjectTopics =
          topics.filter(
            (t) => t.subjectId === subject.id
          );

        return (
          <Card key={subject.id}>
            <CardContent className="p-6">

              <h2 className="text-xl font-semibold mb-4">
                {subject.name}
              </h2>

              <div className="grid md:grid-cols-3 gap-4">

                {subjectTopics.map((topic) => (
                  <Card key={topic.id}>
                    <CardContent className="p-4 space-y-3">

                      <h3 className="font-medium">
                        {topic.topicName}
                      </h3>

                      <Button asChild className="w-full">
                        <Link
                          href={`/topic-test/${topic.id}`}
                        >
                          Start Mock Test
                        </Link>
                      </Button>

                    </CardContent>
                  </Card>
                ))}

              </div>

            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}