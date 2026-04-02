import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ChatUI from "@/components/ChatUI";

function useDocumentMetadata(title: string, description: string) {
  useEffect(() => {
    document.title = title;

    const descriptionTag =
      document.querySelector<HTMLMetaElement>('meta[name="description"]') ??
      document.head.appendChild(document.createElement("meta"));

    descriptionTag.name = "description";
    descriptionTag.content = description;
  }, [description, title]);
}

function HomePage() {
  useDocumentMetadata(
    "AG-UI — The Open Protocol for Agent↔User Interaction",
    "AG-UI is the open protocol that standardizes how AI agents connect with frontend applications.",
  );

  return <ChatUI />;
}

function ChatPage() {
  useDocumentMetadata("Chat — AG-UI Assistant", "Chat with the AG-UI assistant");

  return <ChatUI />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
