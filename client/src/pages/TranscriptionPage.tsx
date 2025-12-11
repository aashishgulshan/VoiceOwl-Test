import { useState, useTransition } from "react";
import { Input, Button } from "../components";
import toast from "react-hot-toast";

import { transcriptionAPI } from "../api/transcription.api";
import { azureAPI } from "../api/azure.api";

export default function TranscriptionPage() {
  const [audioUrl, setAudioUrl] = useState("");
  const [records, setRecords] = useState([]);

  const [isPending, startTransition] = useTransition();

  const createLocal = () => {
    if (!audioUrl) return toast.error("Audio URL is required");

    startTransition(async () => {
      try {
        await transcriptionAPI.create(audioUrl);
        toast.success("Local transcription created");
      } catch {
        toast.error("Failed to create transcription");
      }
    });
  };

  const createAzure = () => {
    if (!audioUrl) return toast.error("Audio URL is required");

    startTransition(async () => {
      try {
        await azureAPI.create(audioUrl);
        toast.success("Azure transcription (mock) created");
      } catch {
        toast.error("Failed to create Azure transcription");
      }
    });
  };

  const loadRecords = () => {
    startTransition(async () => {
      try {
        const res = await transcriptionAPI.getAll();
        setRecords(res.data.data || []);
      } catch {
        toast.error("Failed to load records");
      }
    });
  };

  return (
    <div className="p-6 max-w-2xl mx-auto flex flex-col gap-4">
      <h1 className="text-3xl font-bold">VoiceOwl Transcriptions</h1>

      <Input
        placeholder="Enter audio URL…"
        value={audioUrl}
        onChange={(e:any) => setAudioUrl(e.target.value)}
      />

      <div className="flex gap-3">
        <Button onClick={createLocal} disabled={isPending}>
          Local Transcription
        </Button>

        <Button onClick={createAzure} disabled={isPending}>
          Azure Mock Transcription
        </Button>
      </div>

      <Button onClick={loadRecords} disabled={isPending}>
        Load Transcriptions
      </Button>

      {isPending && <p className="text-gray-500">Loading…</p>}

      <div className="flex flex-col gap-3 mt-4">
        {records.map((r: any) => (
          <div key={r._id} className="p-4 border rounded-xl bg-white shadow">
            <p><strong>ID:</strong> {r._id}</p>
            <p><strong>Audio:</strong> {r.audioUrl}</p>
            <p><strong>Text:</strong> {r.transcription}</p>
            <p><strong>Source:</strong> {r.source}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
