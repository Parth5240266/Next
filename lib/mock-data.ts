import {
  Bot,
  CopyCheck,
  FileText,
  Files,
  MessageSquare,
  Share2,
  UploadCloud,
} from "lucide-react";

export const stats = [
  {
    label: "Total Documents",
    value: "8,240",
    change: "+12.4%",
    icon: Files,
  },
  {
    label: "Processed Documents",
    value: "7,180",
    change: "+9.1%",
    icon: FileText,
  },
  {
    label: "Duplicates Found",
    value: "128",
    change: "-2.3%",
    icon: CopyCheck,
  },
  {
    label: "Connected Sources",
    value: "12",
    change: "+1 this week",
    icon: Share2,
  },
];

export const recentActivity = [
  {
    title: "Invoice_3421.pdf processed",
    meta: "AI Extraction • 2m ago",
    status: "Completed",
  },
  {
    title: "New Dropbox connection added",
    meta: "Integrations • 14m ago",
    status: "Synced",
  },
  {
    title: "3 potential duplicates flagged",
    meta: "Duplicate Detection • 32m ago",
    status: "Review",
  },
  {
    title: "Chat summary exported",
    meta: "Chat with Documents • 1h ago",
    status: "Success",
  },
];

export const documents = [
  {
    name: "Invoice_Jan_24.pdf",
    type: "Invoice",
    source: "Upload",
    status: "Processed",
  },
  {
    name: "MSA_Acme_v3.docx",
    type: "Contract",
    source: "Google Drive",
    status: "Pending",
  },
  {
    name: "Employee_Handbook.pdf",
    type: "Manual",
    source: "Dropbox",
    status: "Processed",
  },
  {
    name: "NDA_Template.docx",
    type: "Policy",
    source: "OneDrive",
    status: "Duplicate",
  },
  {
    name: "Invoice_Feb_24.pdf",
    type: "Invoice",
    source: "Upload",
    status: "Processed",
  },
  {
    name: "Vendor_Contract_v2.docx",
    type: "Contract",
    source: "SharePoint",
    status: "Processed",
  },
];

export const uploadSources = [
  { title: "Upload", description: "Drag & drop or browse files", icon: UploadCloud },
  { title: "Email", description: "Forward inbox attachments", icon: MessageSquare },
  { title: "Google Drive", description: "Sync folders securely", icon: Share2 },
  { title: "OneDrive", description: "Keep files aligned", icon: Share2 },
  { title: "SharePoint", description: "Enterprise document hubs", icon: Share2 },
  { title: "Dropbox", description: "Sync shared folders", icon: Share2 },
];

export const duplicateList = [
  {
    original: "Invoice_Jan_24.pdf",
    duplicate: "Invoice_January_Final.pdf",
    similarity: 0.94,
  },
  {
    original: "NDA_Template.docx",
    duplicate: "NDA_Template_Copy.docx",
    similarity: 0.91,
  },
  {
    original: "Project_Plan.pdf",
    duplicate: "Project_Plan_v2.pdf",
    similarity: 0.88,
  },
];

export const chatDocuments = [
  { name: "Invoice_Jan_24.pdf", type: "Invoice", status: "Processed" },
  { name: "MSA_Acme_v3.docx", type: "Contract", status: "Pending" },
  { name: "HR_Policy_2024.pdf", type: "Policy", status: "Processed" },
];

export const chatMessages = [
  {
    role: "ai",
    content: "This invoice total is ₹45,000 with payment due on 28 Feb 2024.",
    icon: Bot,
  },
  {
    role: "user",
    content: "Summarize key clauses from the contract.",
    icon: MessageSquare,
  },
  {
    role: "ai",
    content: "Clause 4 discusses termination conditions and notice periods.",
    icon: Bot,
  },
  {
    role: "ai",
    content: "Confidentiality obligations are outlined in Clause 7 for 24 months.",
    icon: Bot,
  },
];

