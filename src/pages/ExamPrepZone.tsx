import { Helmet } from "react-helmet-async";
import ExamPrepView from "@/features/exam-prep/ExamPrepView";

export default function ExamPrepZone() {
  return (
    <>
      <Helmet>
        <title>Exam Prep Zone — Vertex</title>
        <meta
          name="description"
          content="Analyze past papers, detect question patterns, and get targeted practice before your exam."
        />
        <link rel="canonical" href="https://www.vertexed.app/exam-prep" />
      </Helmet>
      <ExamPrepView />
    </>
  );
}
