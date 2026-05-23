import { useEffect, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TopicMock = {
  id: number;

  title: string;

  examType: string;

  subjectName: string;

  topicName: string;

  isTopicMock: boolean;
};

export default function AdminTopicMocksPage() {

  const [topicMocks, setTopicMocks] =
    useState<TopicMock[]>([]);

  const [title, setTitle] =
    useState("");

  const [examType, setExamType] =
    useState("SSC");

  const [subjectName, setSubjectName] =
    useState("");

  const [topicName, setTopicName] =
    useState("");

  const [file, setFile] =
    useState<File | null>(null);

  useEffect(() => {
    fetchMocks();
  }, []);

  async function fetchMocks() {

    const res =
      await fetch(
        "http://localhost:8080/api/exams"
      );

    const data =
      await res.json();

    const mocks =
      data.exams.filter(
        (e: TopicMock) =>
          e.isTopicMock
      );

    setTopicMocks(mocks);
  }

  async function createTopicMock() {

    const createRes =
      await fetch(
        "http://localhost:8080/api/exams",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            title,
            examType,
            duration: 60,
            totalMarks: 100,
            negativeMarks: 0.25,

            isTopicMock: true,

            subjectName,

            topicName,
          }),
        }
      );

    const exam =
      await createRes.json();

    if (!file) {
      alert("Select file");
      return;
    }

    const formData =
      new FormData();

    formData.append(
      "file",
      file
    );

    await fetch(
      `http://localhost:8080/api/admin/exams/${exam.id}/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    alert(
      "Topic mock created"
    );

    fetchMocks();

    setTitle("");
    setSubjectName("");
    setTopicName("");
  }

  return (
    <div className="p-6 space-y-6">

      <div>

        <h1 className="text-3xl font-bold">
          Topic Mock Management
        </h1>

        <p className="text-muted-foreground">
          Create topic wise mock tests
        </p>

      </div>

      <Card>

        <CardContent className="p-6 space-y-4">

          <Input
            placeholder="Mock Test Title"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
          />

          <Select
            value={examType}
            onValueChange={
              setExamType
            }
          >

            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>

            <SelectContent>

              <SelectItem value="SSC">
                SSC
              </SelectItem>

              <SelectItem value="RRB">
                RRB
              </SelectItem>

              <SelectItem value="BANKING">
                Banking
              </SelectItem>

            </SelectContent>

          </Select>

          <Input
            placeholder="Subject Name"
            value={subjectName}
            onChange={(e) =>
              setSubjectName(
                e.target.value
              )
            }
          />

          <Input
            placeholder="Topic Name"
            value={topicName}
            onChange={(e) =>
              setTopicName(
                e.target.value
              )
            }
          />

          <input
            type="file"
            accept=".pdf,.txt,.docx"
            onChange={(e) =>
              setFile(
                e.target.files?.[0] ||
                  null
              )
            }
          />

          <Button
            onClick={
              createTopicMock
            }
          >
            Create Topic Mock
          </Button>

        </CardContent>

      </Card>

      <div className="grid md:grid-cols-3 gap-4">

        {topicMocks.map((mock) => (

          <Card key={mock.id}>

            <CardContent className="p-4 space-y-3">

              <div>

                <h2 className="font-semibold">
                  {mock.subjectName}
                </h2>

                <p className="text-sm text-muted-foreground">
                  {mock.topicName}
                </p>

              </div>

              <div className="text-sm">
                {mock.examType}
              </div>

              <Button
                className="w-full"
                onClick={() => {
                  window.location.href =
                    `/admin/exams/${mock.id}/questions`;
                }}
              >
                Manage Questions
              </Button>

            </CardContent>

          </Card>

        ))}

      </div>

    </div>
  );
}