"use client"

import { useState } from "react"
import { Search, Filter, Download, Plus, Calendar, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ClaimsTable, type Claim } from "@/components/dashboard/claims-table"
import { ClaimDetailModal } from "@/components/dashboard/claim-detail-modal"

const allClaims: Claim[] = [
  {
    id: "CLM-2024-4521",
    claimant: "Michael Johnson",
    type: "Auto Insurance",
    amount: 15750,
    date: "Apr 12, 2026",
    riskScore: 87,
    status: "investigating",
  },
  {
    id: "CLM-2024-4520",
    claimant: "Sarah Williams",
    type: "Health Insurance",
    amount: 8420,
    date: "Apr 12, 2026",
    riskScore: 23,
    status: "approved",
  },
  {
    id: "CLM-2024-4519",
    claimant: "Robert Chen",
    type: "Property Insurance",
    amount: 42000,
    date: "Apr 11, 2026",
    riskScore: 65,
    status: "pending",
  },
  {
    id: "CLM-2024-4518",
    claimant: "Emily Davis",
    type: "Auto Insurance",
    amount: 5200,
    date: "Apr 11, 2026",
    riskScore: 12,
    status: "approved",
  },
  {
    id: "CLM-2024-4517",
    claimant: "James Wilson",
    type: "Life Insurance",
    amount: 125000,
    date: "Apr 10, 2026",
    riskScore: 92,
    status: "investigating",
  },
  {
    id: "CLM-2024-4516",
    claimant: "Maria Garcia",
    type: "Health Insurance",
    amount: 3200,
    date: "Apr 10, 2026",
    riskScore: 8,
    status: "approved",
  },
  {
    id: "CLM-2024-4515",
    claimant: "David Lee",
    type: "Property Insurance",
    amount: 78500,
    date: "Apr 9, 2026",
    riskScore: 74,
    status: "investigating",
  },
  {
    id: "CLM-2024-4514",
    claimant: "Jennifer Brown",
    type: "Auto Insurance",
    amount: 12300,
    date: "Apr 9, 2026",
    riskScore: 45,
    status: "pending",
  },
  {
    id: "CLM-2024-4513",
    claimant: "Thomas Anderson",
    type: "Life Insurance",
    amount: 250000,
    date: "Apr 8, 2026",
    riskScore: 31,
    status: "approved",
  },
  {
    id: "CLM-2024-4512",
    claimant: "Lisa Martinez",
    type: "Health Insurance",
    amount: 15800,
    date: "Apr 8, 2026",
    riskScore: 56,
    status: "pending",
  },
]

export default function ClaimsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [riskFilter, setRiskFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const filteredClaims = allClaims.filter(claim => {
    const matchesSearch = 
      claim.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.claimant.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || claim.status === statusFilter
    
    const matchesRisk = 
      riskFilter === "all" ||
      (riskFilter === "high" && claim.riskScore >= 80) ||
      (riskFilter === "medium" && claim.riskScore >= 50 && claim.riskScore < 80) ||
      (riskFilter === "low" && claim.riskScore < 50)
    
    const matchesType = typeFilter === "all" || claim.type === typeFilter

    return matchesSearch && matchesStatus && matchesRisk && matchesType
  })

  const activeFiltersCount = [statusFilter, riskFilter, typeFilter].filter(f => f !== "all").length

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Claims Analysis</h1>
          <p className="text-muted-foreground">
            Review and analyze all insurance claims
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" className="gradient-primary text-white border-0">
            <Plus className="h-4 w-4 mr-2" />
            New Claim
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="glass rounded-xl p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by claim ID or claimant name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10"
            />
          </div>

          {/* Filter Toggle (Mobile) */}
          <Button 
            variant="outline" 
            className="lg:hidden"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {activeFiltersCount > 0 && (
              <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                {activeFiltersCount}
              </span>
            )}
          </Button>

          {/* Desktop Filters */}
          <div className="hidden lg:flex items-center gap-3">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px] h-10">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="investigating">Investigating</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>

            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-[150px] h-10">
                <SelectValue placeholder="Risk Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[150px] h-10">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Auto Insurance">Auto</SelectItem>
                <SelectItem value="Health Insurance">Health</SelectItem>
                <SelectItem value="Property Insurance">Property</SelectItem>
                <SelectItem value="Life Insurance">Life</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="icon" className="h-10 w-10">
              <Calendar className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Filters */}
        {showFilters && (
          <div className="lg:hidden mt-4 pt-4 border-t border-border grid gap-3 sm:grid-cols-3">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="investigating">Investigating</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>

            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Risk Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Auto Insurance">Auto</SelectItem>
                <SelectItem value="Health Insurance">Health</SelectItem>
                <SelectItem value="Property Insurance">Property</SelectItem>
                <SelectItem value="Life Insurance">Life</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {statusFilter !== "all" && (
              <button 
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                onClick={() => setStatusFilter("all")}
              >
                Status: {statusFilter}
                <X className="h-3 w-3" />
              </button>
            )}
            {riskFilter !== "all" && (
              <button 
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                onClick={() => setRiskFilter("all")}
              >
                Risk: {riskFilter}
                <X className="h-3 w-3" />
              </button>
            )}
            {typeFilter !== "all" && (
              <button 
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                onClick={() => setTypeFilter("all")}
              >
                Type: {typeFilter}
                <X className="h-3 w-3" />
              </button>
            )}
            <button 
              className="text-xs text-muted-foreground hover:text-foreground"
              onClick={() => {
                setStatusFilter("all")
                setRiskFilter("all")
                setTypeFilter("all")
              }}
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{filteredClaims.length}</span> of{" "}
          <span className="font-medium text-foreground">{allClaims.length}</span> claims
        </p>
      </div>

      {/* Claims Table */}
      <ClaimsTable 
        claims={filteredClaims} 
        onViewClaim={(claim) => setSelectedClaim(claim)}
      />

      {/* Claim Detail Modal */}
      <ClaimDetailModal
        claim={selectedClaim}
        isOpen={!!selectedClaim}
        onClose={() => setSelectedClaim(null)}
      />
    </div>
  )
}
