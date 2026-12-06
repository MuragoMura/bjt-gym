"use client";

import { useState } from "react";
import Background from "@/components/dojo/background";
import DojoShell from "@/components/dojo/shell";
import Dashboard from "@/components/dojo/dashboard";
import Sprint from "@/components/dojo/sprint";
import Path from "@/components/dojo/path";
import Exam from "@/components/dojo/exam";

export default function DojoPage() {
  const [view, setView] = useState("dashboard");

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <Background accent="#e0463a" showKanji={true} />
      <DojoShell view={view} setView={setView}>
        {view === "dashboard" && <Dashboard goTo={setView} />}
        {view === "sprint" && <Sprint goTo={setView} />}
        {view === "path" && <Path goTo={setView} />}
        {view === "exam" && <Exam goTo={setView} />}
      </DojoShell>
    </div>
  );
}
