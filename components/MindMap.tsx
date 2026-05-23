"use client";

import { useState } from "react";
import { nodes, profileData, NodeId, ProfileNode } from "./data";

function DetailCard({
  node,
  onClose,
}: {
  node: ProfileNode;
  onClose: () => void;
}) {
  return (
    <div className="mt-3 animate-fade-in border border-blue-200 rounded-xl bg-blue-50 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-semibold text-blue-900 text-sm">
          {node.label}
        </span>
        <button
          onClick={onClose}
          className="text-blue-400 hover:text-blue-700 text-xs border border-blue-200 rounded px-2 py-0.5"
        >
          Tutup
        </button>
      </div>
      <ul className="space-y-2">
        {node.items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm">
            <span className="text-blue-400 mt-0.5">•</span>
            <span>
              <span className="font-medium text-blue-900">{item.label}:</span>{" "}
              <span className="text-blue-700">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NodeSection({
  node,
  isActive,
  onToggle,
}: {
  node: ProfileNode;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex flex-col items-center">
      <button
        onClick={onToggle}
        className={`flex flex-col items-center gap-1.5 px-5 py-3 rounded-xl border text-sm font-medium transition-colors duration-150 w-32
          ${
            isActive
              ? "bg-blue-700 border-blue-700 text-white"
              : "bg-white border-blue-200 text-blue-900 hover:border-blue-400 hover:bg-blue-50"
          }`}
      >
        <span>{node.label}</span>
      </button>
      {isActive && (
        <div className="w-64 max-w-xs">
          <DetailCard node={node} onClose={onToggle} />
        </div>
      )}
    </div>
  );
}

export default function MindMap() {
  const [activeNode, setActiveNode] = useState<NodeId | null>(null);

  const toggle = (id: NodeId) =>
    setActiveNode((prev) => (prev === id ? null : id));

  const byId = (id: NodeId) => nodes.find((n) => n.id === id)!;

  return (
    <div className="flex flex-col items-center gap-8 py-12 px-4">
      <div className="flex gap-8 justify-center">
        <NodeSection
          node={byId("biodata")}
          isActive={activeNode === "biodata"}
          onToggle={() => toggle("biodata")}
        />
        <NodeSection
          node={byId("hobi")}
          isActive={activeNode === "hobi"}
          onToggle={() => toggle("hobi")}
        />
      </div>

      <div className="flex flex-col items-center gap-2 border-2 border-blue-300 rounded-2xl px-8 py-6 bg-blue-50 w-56 text-center">
        <div className="w-50 h-50 rounded-3xl overflow-hidden flex items-center justify-center text-white ">
          <img src="/img/Foto.png" alt="foto profil" />
        </div>
        <p className="font-semibold text-blue-900 text-base mt-1">
          {profileData.name}
        </p>
        <p className="text-blue-500 text-xs leading-snug">
          {profileData.title}
        </p>
      </div>

      <div className="flex gap-8 justify-center">
        <NodeSection
          node={byId("kemampuan")}
          isActive={activeNode === "kemampuan"}
          onToggle={() => toggle("kemampuan")}
        />
        <NodeSection
          node={byId("akademik")}
          isActive={activeNode === "akademik"}
          onToggle={() => toggle("akademik")}
        />
      </div>
    </div>
  );
}
