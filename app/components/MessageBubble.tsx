// app/components/MessageBubble.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";

type Props = {
  id?: string;
  role: "user" | "assistant" | "system";
  text: string;
  timestamp?: string;
  typing?: boolean;
};

export default function MessageBubble({ role, text, timestamp, typing }: Props) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
      className={`flex items-end gap-2 mb-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-neutral-700 flex items-center justify-center text-xl">
          🤖
        </div>
      )}
      <div
        className={`max-w-[75%] px-4 py-2 rounded-2xl shadow-sm ${
          isUser
            ? "bg-blue-600 text-white rounded-br-none"
            : "bg-neutral-800 text-neutral-100 rounded-bl-none"
        }`}
      >
        {typing ? (
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce delay-100" />
            <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce delay-200" />
          </div>
        ) : (
          <div className="text-sm whitespace-pre-wrap">{text}</div>
        )}
        {timestamp && (
          <div className="text-[10px] opacity-60 mt-1 text-right">
            {timestamp}
          </div>
        )}
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-xl">
          😊
        </div>
      )}
    </motion.div>
  );
}