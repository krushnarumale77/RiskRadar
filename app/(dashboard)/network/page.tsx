"use client"

import { useState } from "react"
import { 
  Network, 
  Users, 
  AlertTriangle, 
  Eye,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Filter,
  Download
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Network node data
const networkNodes = [
  { id: "n1", type: "person", name: "Michael Johnson", risk: "high", claims: 3, x: 400, y: 200 },
  { id: "n2", type: "person", name: "Sarah Williams", risk: "medium", claims: 2, x: 250, y: 350 },
  { id: "n3", type: "person", name: "Robert Chen", risk: "high", claims: 4, x: 550, y: 350 },
  { id: "n4", type: "person", name: "Emily Davis", risk: "low", claims: 1, x: 150, y: 200 },
  { id: "n5", type: "address", name: "123 Oak Street", risk: "medium", claims: 5, x: 400, y: 450 },
  { id: "n6", type: "phone", name: "+1 555-0123", risk: "high", claims: 6, x: 600, y: 200 },
  { id: "n7", type: "person", name: "James Wilson", risk: "high", claims: 2, x: 650, y: 450 },
  { id: "n8", type: "bank", name: "Account ***4521", risk: "medium", claims: 3, x: 300, y: 120 },
]

const networkEdges = [
  { from: "n1", to: "n5", type: "address" },
  { from: "n2", to: "n5", type: "address" },
  { from: "n3", to: "n5", type: "address" },
  { from: "n1", to: "n6", type: "phone" },
  { from: "n3", to: "n6", type: "phone" },
  { from: "n7", to: "n6", type: "phone" },
  { from: "n1", to: "n8", type: "bank" },
  { from: "n4", to: "n8", type: "bank" },
  { from: "n2", to: "n8", type: "bank" },
]

const fraudRings = [
  {
    id: 1,
    name: "Oak Street Network",
    members: 4,
    claims: 12,
    totalValue: 245000,
    risk: "critical",
    detected: "Apr 10, 2026",
  },
  {
    id: 2,
    name: "Medical Fraud Ring",
    members: 6,
    claims: 18,
    totalValue: 520000,
    risk: "high",
    detected: "Apr 8, 2026",
  },
  {
    id: 3,
    name: "Auto Claim Cluster",
    members: 3,
    claims: 7,
    totalValue: 89000,
    risk: "medium",
    detected: "Apr 5, 2026",
  },
]

const getRiskColor = (risk: string) => {
  switch (risk) {
    case "critical":
    case "high":
      return "stroke-destructive fill-destructive"
    case "medium":
      return "stroke-warning fill-warning"
    default:
      return "stroke-success fill-success"
  }
}

const getNodeColor = (risk: string) => {
  switch (risk) {
    case "high":
      return "bg-destructive/20 border-destructive text-destructive"
    case "medium":
      return "bg-warning/20 border-warning text-warning"
    default:
      return "bg-success/20 border-success text-success"
  }
}

const getNodeIcon = (type: string) => {
  switch (type) {
    case "person":
      return "P"
    case "address":
      return "A"
    case "phone":
      return "T"
    case "bank":
      return "B"
    default:
      return "?"
  }
}

export default function FraudNetworkPage() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [filterType, setFilterType] = useState("all")

  const filteredNodes = filterType === "all" 
    ? networkNodes 
    : networkNodes.filter(n => n.type === filterType)

  const selectedNodeData = networkNodes.find(n => n.id === selectedNode)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Fraud Network</h1>
          <p className="text-muted-foreground">
            Visualize connections between suspicious entities
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" className="gradient-primary text-white border-0">
            <Network className="h-4 w-4 mr-2" />
            Analyze Network
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
              <AlertTriangle className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Fraud Rings</p>
              <p className="text-2xl font-bold">3</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
              <Users className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Connected Entities</p>
              <p className="text-2xl font-bold">13</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Network className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Connections</p>
              <p className="text-2xl font-bold">24</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-3/10">
              <Eye className="h-5 w-5 text-chart-3" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Under Investigation</p>
              <p className="text-2xl font-bold">7</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Network Visualization */}
        <div className="lg:col-span-2 glass rounded-xl overflow-hidden">
          {/* Controls */}
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="flex items-center gap-2">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[140px] h-9">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="person">People</SelectItem>
                  <SelectItem value="address">Addresses</SelectItem>
                  <SelectItem value="phone">Phone Numbers</SelectItem>
                  <SelectItem value="bank">Bank Accounts</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-sm text-muted-foreground w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={() => setZoom(Math.min(2, zoom + 0.1))}
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 ml-2">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Graph Area */}
          <div className="relative h-[500px] bg-muted/30 overflow-hidden">
            <svg 
              className="w-full h-full"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
            >
              {/* Edges */}
              {networkEdges.map((edge, i) => {
                const fromNode = networkNodes.find(n => n.id === edge.from)
                const toNode = networkNodes.find(n => n.id === edge.to)
                if (!fromNode || !toNode) return null
                
                const isHighlighted = selectedNode === edge.from || selectedNode === edge.to
                
                return (
                  <line
                    key={i}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    className={cn(
                      "stroke-2 transition-all",
                      isHighlighted ? "stroke-primary" : "stroke-border"
                    )}
                    strokeDasharray={edge.type === "phone" ? "5,5" : undefined}
                  />
                )
              })}

              {/* Nodes */}
              {filteredNodes.map((node) => {
                const isSelected = selectedNode === node.id
                const isConnected = networkEdges.some(
                  e => (e.from === selectedNode && e.to === node.id) ||
                       (e.to === selectedNode && e.from === node.id)
                )
                
                return (
                  <g 
                    key={node.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedNode(isSelected ? null : node.id)}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 32 : 28}
                      className={cn(
                        "transition-all",
                        getRiskColor(node.risk),
                        isSelected ? "fill-opacity-30 stroke-[3]" : "fill-opacity-20 stroke-[2]",
                        !selectedNode || isSelected || isConnected ? "opacity-100" : "opacity-30"
                      )}
                    />
                    <text
                      x={node.x}
                      y={node.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className={cn(
                        "text-sm font-bold fill-current",
                        node.risk === "high" ? "text-destructive" :
                        node.risk === "medium" ? "text-warning" : "text-success"
                      )}
                    >
                      {getNodeIcon(node.type)}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 45}
                      textAnchor="middle"
                      className="text-xs fill-muted-foreground"
                    >
                      {node.name.length > 15 ? node.name.slice(0, 15) + "..." : node.name}
                    </text>
                  </g>
                )
              })}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 glass rounded-lg p-3">
              <p className="text-xs font-medium mb-2">Node Types</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">P</div>
                  <span className="text-muted-foreground">Person</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">A</div>
                  <span className="text-muted-foreground">Address</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">T</div>
                  <span className="text-muted-foreground">Phone</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">B</div>
                  <span className="text-muted-foreground">Bank</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-6">
          {/* Selected Node Details */}
          {selectedNodeData && (
            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold mb-4">Entity Details</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Name</span>
                  <span className="text-sm font-medium">{selectedNodeData.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Type</span>
                  <span className="text-sm font-medium capitalize">{selectedNodeData.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Risk Level</span>
                  <span className={cn(
                    "text-xs font-medium px-2 py-0.5 rounded-full",
                    getNodeColor(selectedNodeData.risk)
                  )}>
                    {selectedNodeData.risk.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Related Claims</span>
                  <span className="text-sm font-medium">{selectedNodeData.claims}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Connections</span>
                  <span className="text-sm font-medium">
                    {networkEdges.filter(e => e.from === selectedNodeData.id || e.to === selectedNodeData.id).length}
                  </span>
                </div>
              </div>
              <Button className="w-full mt-4" variant="outline" size="sm">
                View Full Profile
              </Button>
            </div>
          )}

          {/* Detected Fraud Rings */}
          <div className="glass rounded-xl p-5">
            <h3 className="font-semibold mb-4">Detected Fraud Rings</h3>
            <div className="space-y-3">
              {fraudRings.map((ring) => (
                <div 
                  key={ring.id}
                  className="p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-medium text-sm">{ring.name}</span>
                    <span className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full",
                      ring.risk === "critical" ? "bg-destructive/10 text-destructive" :
                      ring.risk === "high" ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"
                    )}>
                      {ring.risk.toUpperCase()}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                    <div>
                      <p className="font-medium text-foreground">{ring.members}</p>
                      <p>Members</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{ring.claims}</p>
                      <p>Claims</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">${(ring.totalValue / 1000).toFixed(0)}K</p>
                      <p>Value</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
