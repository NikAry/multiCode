"use client";

import Editor from "@monaco-editor/react";

export default function CodeEditor() {
  return (
    <Editor
      height="100%"
      width="100%"
      defaultValue="// Start coding"
      path="main.js"
      keepCurrentModel
      defaultLanguage="javascript"
      options={{
        automaticLayout: true,
        minimap: { enabled: true },
        fontSize: 14,
        padding: { top: 8 },
      }}
    />
  );
}