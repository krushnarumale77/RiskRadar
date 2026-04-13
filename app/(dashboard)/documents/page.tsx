"use client"

import { useState, useCallback } from "react"
import { 
  Upload, 
  FileText, 
  Image, 
  File,
  CheckCircle,
  AlertTriangle,
  Clock,
  X,
  Eye,
  Download,
  Trash2,
  Search,
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface Document {
  id: string
  name: string
  type: "pdf" | "image" | "document"
  size: string
  claimId: string
  uploadDate: string
  status: "verified" | "suspicious" | "pending"
  confidence?: number
}

const documents: Document[] = [
  {
    id: "DOC-001",
    name: "Medical_Report_Johnson.pdf",
    type: "pdf",
    size: "2.4 MB",
    claimId: "CLM-2024-4521",
    uploadDate: "Apr 12, 2026",
    status: "suspicious",
    confidence: 78,
  },
  {
    id: "DOC-002",
    name: "Accident_Photo_1.jpg",
    type: "image",
    size: "1.8 MB",
    claimId: "CLM-2024-4521",
    uploadDate: "Apr 12, 2026",
    status: "verified",
    confidence: 96,
  },
  {
    id: "DOC-003",
    name: "Police_Report.pdf",
    type: "pdf",
    size: "856 KB",
    claimId: "CLM-2024-4519",
    uploadDate: "Apr 11, 2026",
    status: "verified",
    confidence: 99,
  },
  {
    id: "DOC-004",
    name: "Insurance_Claim_Form.pdf",
    type: "pdf",
    size: "340 KB",
    claimId: "CLM-2024-4517",
    uploadDate: "Apr 10, 2026",
    status: "pending",
  },
  {
    id: "DOC-005",
    name: "Property_Damage_Photos.zip",
    type: "document",
    size: "15.2 MB",
    claimId: "CLM-2024-4515",
    uploadDate: "Apr 9, 2026",
    status: "suspicious",
    confidence: 65,
  },
  {
    id: "DOC-006",
    name: "Repair_Estimate.pdf",
    type: "pdf",
    size: "1.1 MB",
    claimId: "CLM-2024-4515",
    uploadDate: "Apr 9, 2026",
    status: "verified",
    confidence: 92,
  },
]

const getFileIcon = (type: string) => {
  switch (type) {
    case "pdf":
      return FileText
    case "image":
      return Image
    default:
      return File
  }
}

const getStatusConfig = (status: string) => {
  switch (status) {
    case "verified":
      return { 
        icon: CheckCircle, 
        label: "Verified", 
        className: "bg-success/10 text-success border-success/30" 
      }
    case "suspicious":
      return { 
        icon: AlertTriangle, 
        label: "Suspicious", 
        className: "bg-destructive/10 text-destructive border-destructive/30" 
      }
    default:
      return { 
        icon: Clock, 
        label: "Pending", 
        className: "bg-warning/10 text-warning border-warning/30" 
      }
  }
}

export default function DocumentsPage() {
  const [isDragging, setIsDragging] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    setUploadedFiles(prev => [...prev, ...files])
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setUploadedFiles(prev => [...prev, ...files])
  }, [])

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.claimId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || doc.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Document Verification</h1>
          <p className="text-muted-foreground">
            Upload and verify claim documents using AI analysis
          </p>
        </div>
      </div>

      {/* Upload Area */}
      <div
        className={cn(
          "glass rounded-xl border-2 border-dashed transition-all duration-200",
          isDragging ? "border-primary bg-primary/5" : "border-border"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center p-10">
          <div className={cn(
            "flex h-16 w-16 items-center justify-center rounded-2xl mb-4 transition-colors",
            isDragging ? "bg-primary/20" : "bg-muted"
          )}>
            <Upload className={cn(
              "h-8 w-8 transition-colors",
              isDragging ? "text-primary" : "text-muted-foreground"
            )} />
          </div>
          <h3 className="text-lg font-semibold mb-1">Upload Documents</h3>
          <p className="text-sm text-muted-foreground text-center mb-4">
            Drag and drop files here, or click to browse
          </p>
          <div className="flex items-center gap-3">
            <label>
              <input
                type="file"
                multiple
                className="sr-only"
                onChange={handleFileSelect}
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              />
              <Button asChild className="cursor-pointer gradient-primary text-white border-0">
                <span>
                  <Upload className="h-4 w-4 mr-2" />
                  Browse Files
                </span>
              </Button>
            </label>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Supported formats: PDF, JPG, PNG, DOC, DOCX (Max 50MB)
          </p>
        </div>
      </div>

      {/* Uploaded Files Queue */}
      {uploadedFiles.length > 0 && (
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Upload Queue</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setUploadedFiles([])}
            >
              Clear All
            </Button>
          </div>
          <div className="space-y-3">
            {uploadedFiles.map((file, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 text-warning">
                    <Clock className="h-4 w-4 animate-pulse" />
                    <span className="text-xs font-medium">Processing...</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setUploadedFiles(prev => prev.filter((_, i) => i !== index))}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="glass rounded-xl p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by filename or claim ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[160px] h-10">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="suspicious">Suspicious</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredDocs.map((doc) => {
          const FileIcon = getFileIcon(doc.type)
          const statusConfig = getStatusConfig(doc.status)
          const StatusIcon = statusConfig.icon

          return (
            <div 
              key={doc.id}
              className="glass rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                  <FileIcon className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className={cn(
                  "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
                  statusConfig.className
                )}>
                  <StatusIcon className="h-3 w-3" />
                  {statusConfig.label}
                </div>
              </div>

              {/* File Info */}
              <h4 className="font-medium text-sm truncate mb-1">{doc.name}</h4>
              <p className="text-xs text-muted-foreground mb-3">
                {doc.size} • {doc.uploadDate}
              </p>

              {/* Claim ID */}
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-muted-foreground">Claim ID</span>
                <span className="font-mono font-medium">{doc.claimId}</span>
              </div>

              {/* Confidence Score */}
              {doc.confidence && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground">AI Confidence</span>
                    <span className={cn(
                      "font-medium",
                      doc.confidence >= 90 ? "text-success" :
                      doc.confidence >= 70 ? "text-warning" : "text-destructive"
                    )}>
                      {doc.confidence}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all",
                        doc.confidence >= 90 ? "bg-success" :
                        doc.confidence >= 70 ? "bg-warning" : "bg-destructive"
                      )}
                      style={{ width: `${doc.confidence}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty State */}
      {filteredDocs.length === 0 && (
        <div className="glass rounded-xl p-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mx-auto mb-4">
            <FileText className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-1">No documents found</h3>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  )
}
