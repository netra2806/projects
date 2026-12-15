"use client";

import { X } from "lucide-react";
import type { Project } from "@/types/project";

interface ProjectViewerProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectViewer({ project, onClose }: ProjectViewerProps) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(8px)",
        padding: "24px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "90vw",
          height: "88vh",
          maxWidth: "1400px",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          background: "linear-gradient(180deg, rgba(20,17,13,0.99), rgba(20,17,13,0.96))",
          border: "1px solid rgba(127,183,255,0.35)",
          borderRadius: "6px",
          boxShadow: "0 24px 80px rgba(0,0,0,0.7)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            padding: "12px 16px",
            borderBottom: "1px solid rgba(127,183,255,0.15)",
            flex: "0 0 auto",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "10px", minWidth: 0 }}>
            <span
              style={{
                fontSize: "9px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: "rgba(127,183,255,0.6)",
                fontFamily: "monospace",
                flex: "0 0 auto",
              }}
            >
              Live
            </span>
            <span
              style={{
                fontSize: "14px",
                color: "#f5f2ed",
                fontFamily: "monospace",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {project.title}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: "0 0 auto" }}>
            <button
              onClick={onClose}
              aria-label="Close"
              style={{
                background: "transparent",
                border: "none",
                color: "rgba(127,183,255,0.75)",
                cursor: "pointer",
                display: "flex",
                padding: "6px",
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Live body */}
        {project.link ? (
          <iframe
            title={project.title}
            src={project.link}
            style={{ flex: "1 1 auto", minHeight: 0, width: "100%", border: 0, background: "#080b11", display: "block" }}
            allow="fullscreen; autoplay; clipboard-read; clipboard-write"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div
            style={{
              flex: "1 1 auto",
              minHeight: 0,
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            }}
          >
            <div style={{ background: "#080b11", minHeight: 0, borderRight: "1px solid rgba(127,183,255,0.15)" }}>
              <img
                src={project.image}
                alt={project.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div style={{ padding: "22px", overflow: "auto", display: "flex", flexDirection: "column", gap: "14px" }}>
              <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 500, letterSpacing: "1px", color: "#f5f2ed", fontFamily: "monospace" }}>
                {project.title}
              </h2>
              {project.description && (
                <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.6, color: "rgba(245,242,237,0.72)", fontFamily: "monospace" }}>
                  {project.description}
                </p>
              )}
              <span style={{ marginTop: "auto", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(127,183,255,0.5)", fontFamily: "monospace" }}>
                No live link for this project
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
