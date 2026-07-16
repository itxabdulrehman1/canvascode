'use client'

import { useState } from 'react'
import TopNavbar from '@/components/layout/TopNavbar'
import LeftSidebar from '@/components/layout/LeftSidebar'
import RightInspector from '@/components/layout/RightInspector'
import UIDesignBoard from '@/components/canvas/UIDesignBoard'
import NodeGraph from '@/components/blueprint/NodeGraph'
import FloatingChat from '@/components/copilot/FloatingChat'
import CompileLoader from '@/components/modals/CompileLoader'
import ExportModal from '@/components/modals/ExportModal'

export type ViewMode = 'ui' | 'backend'

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>('ui')
  const [showCompile, setShowCompile] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [showCopilot, setShowCopilot] = useState(true)

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* ── Top Navigation Bar ── */}
      <TopNavbar
        viewMode={viewMode}
        setViewMode={setViewMode}
        onCompile={() => setShowCompile(true)}
        onExport={() => setShowExport(true)}
        onToggleCopilot={() => setShowCopilot(true)}
      />

      {/* ── Main Workspace ── */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left sidebar is only relevant in UI mode */}
        <LeftSidebar />

        {/* Center canvas – conditionally renders based on viewMode */}
        <main className="flex-1 overflow-hidden relative">
          {viewMode === 'ui' ? <UIDesignBoard /> : <NodeGraph />}

          {/* ── Floating AI Copilot ── */}
          {showCopilot && (
            <FloatingChat onClose={() => setShowCopilot(false)} />
          )}
        </main>

        {/* Right inspector always visible */}
        <RightInspector />
      </div>

      {/* ── Full-screen Overlays (z-[100]) ── */}
      {showCompile && (
        <CompileLoader onClose={() => setShowCompile(false)} />
      )}
      {showExport && (
        <ExportModal onClose={() => setShowExport(false)} />
      )}
    </div>
  )
}