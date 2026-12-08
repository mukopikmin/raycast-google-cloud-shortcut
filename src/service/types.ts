export type Service = SearchEnabledService | SearchDisabledService;

export type SearchEnabledService = {
  name: SearchEnabledServiceName;
  aliases?: string[];
  category: Category;
  url: string;
};

export type SearchDisabledService = {
  name: SearchDisabledServiceName;
  aliases?: string[];
  category: Category;
  url: string;
};

export const searchEnabledServiceNames = [
  "Cloud Run Services",
  "Cloud Run Jobs",
  "Cloud Run Worker Pools",
  "Cloud SQL",
  "AlloyDB",
  "Cloud Storage",
  "Cloud Run functions (1st gen)",
  "Cloud Tasks",
  "Secret Manager",
  "Service Accounts",
  "Pub/Sub",
  "API Gateway",
  "Workflows",
  "Cloud Scheduler",
  "Artifact Registry",
  "Error Reporting",
  "Cloud Monitoring",
  "App Engine",
  "Cloud Build",
  "Kubernetes Engine",
  "Compute Engine",
  "Load Balancing",
  "VPC Networks",
  "IAM & Admin",
  "Datastore",
  "Firestore",
  "Workload Identity Federation",
] as const;

export const searchDisabledServiceNames = [
  "BigQuery",
  "BigQuery Data Transfer",
  "Bigtable",
  "Cloud Spanner",
  "Memorystore",
  "Batch",
  "Transfer Service",
  "Cloud NAT",
  "Cloud DNS",
  "Network Intelligence Center",
  "Cloud Debugger",
  "Organization Policies",
  "Cloud KMS",
  "Certificate Manager",
  "Security Command Center",
  "Web Security Scanner",
  "Cloud Logging",
  "Cloud Trace",
  "Cloud Profiler",
  "Source Repositories",
  "Deployment Manager",
  "Eventarc",
  "Infrastructure Manager",
  "Managed Service for Apache Spark (Dataproc Clusters)",
  "Dataflow",
  "Managed Service for Apache Airflow",
  "Data Fusion",
  "Knowledge Catalog",
  "Gemini Enterprise Agent Platform",
  "Vertex AI Workbench",
  "AutoML",
  "API & Services",
  "API Library",
  "Credentials",
  "Billing",
  "Quotas",
  "Budgets & Alerts",
] as const;

export type ServiceName = SearchEnabledServiceName | SearchDisabledServiceName;

export type SearchEnabledServiceName = (typeof searchEnabledServiceNames)[number];

export const isSearchEnabledService = (value: Service): value is SearchEnabledService => {
  return searchEnabledServiceNames.includes(value.name as SearchEnabledServiceName);
};

export const isSearchEnabledServiceName = (value: ServiceName): value is SearchEnabledServiceName => {
  return searchEnabledServiceNames.includes(value as SearchEnabledServiceName);
};

export type SearchDisabledServiceName = (typeof searchDisabledServiceNames)[number];

type Category =
  | "Compute"
  | "Storage"
  | "Database"
  | "Networking"
  | "Security"
  | "Operations"
  | "DevOps"
  | "Data Analytics"
  | "Machine Learning"
  | "Integration"
  | "Billing";

// Assert that there is no overlap between SearchEnabledServiceName and SearchDisabledServiceName
type Overlap = Extract<SearchEnabledServiceName, SearchDisabledServiceName>;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _: Overlap = null as never;
