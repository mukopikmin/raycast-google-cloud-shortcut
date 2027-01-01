import { Service } from "./types";

export const artifactRegistryConsoleUrl = "https://console.cloud.google.com/artifacts";

export const availableServices: Service[] = [
  {
    name: "Compute Engine",
    category: "Compute",
    url: "https://console.cloud.google.com/compute/instances",
  },

  {
    name: "Kubernetes Engine",
    category: "Compute",
    url: "https://console.cloud.google.com/kubernetes/list",
  },
  {
    name: "Cloud Run Services",
    category: "Compute",
    url: "https://console.cloud.google.com/run/services",
  },
  {
    name: "Cloud Run Jobs",
    category: "Compute",
    url: "https://console.cloud.google.com/run/jobs",
  },
  {
    name: "Cloud Run Worker Pools",
    category: "Compute",
    url: "https://console.cloud.google.com/run/worker-pools",
  },
  {
    name: "Cloud Run functions (1st gen)",
    aliases: ["Cloud Functions", "Cloud Functions gen1"],
    category: "Compute",
    url: "https://console.cloud.google.com/functions",
  },
  {
    name: "App Engine",
    category: "Compute",
    url: "https://console.cloud.google.com/appengine",
  },
  {
    name: "Batch",
    category: "Compute",
    url: "https://console.cloud.google.com/batch/jobs",
  },

  {
    name: "Cloud Storage",
    category: "Storage",
    url: "https://console.cloud.google.com/storage/browser",
  },
  {
    name: "Transfer Service",
    category: "Storage",
    url: "https://console.cloud.google.com/transfer",
  },

  {
    name: "AlloyDB",
    category: "Database",
    url: "https://console.cloud.google.com/alloydb/clusters",
  },
  {
    name: "Bigtable",
    category: "Database",
    url: "https://console.cloud.google.com/bigtable/instances",
  },
  {
    name: "Cloud SQL",
    category: "Database",
    url: "https://console.cloud.google.com/sql/instances",
  },
  {
    name: "Cloud Spanner",
    category: "Database",
    url: "https://console.cloud.google.com/spanner/instances",
  },
  {
    name: "Firestore",
    category: "Database",
    url: "https://console.cloud.google.com/firestore",
  },
  {
    name: "Datastore",
    category: "Database",
    url: "https://console.cloud.google.com/datastore",
  },
  {
    name: "Memorystore",
    category: "Database",
    url: "https://console.cloud.google.com/memorystore",
  },

  {
    name: "VPC Networks",
    category: "Networking",
    url: "https://console.cloud.google.com/networking/networks/list",
  },
  {
    name: "Load Balancing",
    category: "Networking",
    url: "https://console.cloud.google.com/net-services/loadbalancing/list",
  },
  {
    name: "Cloud NAT",
    category: "Networking",
    url: "https://console.cloud.google.com/net-services/nat/list",
  },
  {
    name: "Cloud DNS",
    category: "Networking",
    url: "https://console.cloud.google.com/net-services/dns/zones",
  },
  {
    name: "Network Intelligence Center",
    category: "Networking",
    url: "https://console.cloud.google.com/net-intelligence",
  },

  {
    name: "IAM & Admin",
    category: "Security",
    url: "https://console.cloud.google.com/iam-admin",
  },
  {
    name: "Service Accounts",
    category: "Security",
    url: "https://console.cloud.google.com/iam-admin/serviceaccounts",
  },
  {
    name: "Workload Identity Federation",
    category: "Security",
    url: "https://console.cloud.google.com/iam-admin/workload-identity-pools",
  },
  {
    name: "Organization Policies",
    category: "Security",
    url: "https://console.cloud.google.com/iam-admin/orgpolicies",
  },

  {
    name: "Secret Manager",
    category: "Security",
    url: "https://console.cloud.google.com/security/secret-manager",
  },
  {
    name: "Cloud KMS",
    category: "Security",
    url: "https://console.cloud.google.com/security/kms",
  },
  {
    name: "Certificate Manager",
    category: "Security",
    url: "https://console.cloud.google.com/security/ccm/list",
  },
  {
    name: "Security Command Center",
    category: "Security",
    url: "https://console.cloud.google.com/security/command-center",
  },
  {
    name: "Web Security Scanner",
    category: "Security",
    url: "https://console.cloud.google.com/security/web-scanner",
  },

  {
    name: "Cloud Logging",
    category: "Operations",
    url: "https://console.cloud.google.com/logs",
  },
  {
    name: "Cloud Monitoring",
    category: "Operations",
    url: "https://console.cloud.google.com/monitoring",
  },
  {
    name: "Error Reporting",
    category: "Operations",
    url: "https://console.cloud.google.com/errors",
  },
  {
    name: "Cloud Trace",
    category: "Operations",
    url: "https://console.cloud.google.com/traces/explorer",
  },
  {
    name: "Cloud Profiler",
    category: "Operations",
    url: "https://console.cloud.google.com/profiler",
  },
  {
    name: "Pub/Sub",
    category: "Integration",
    url: "https://console.cloud.google.com/cloudpubsub",
  },
  {
    name: "API Gateway",
    category: "Integration",
    url: "https://console.cloud.google.com/api-gateway",
  },
  {
    name: "Eventarc",
    category: "Integration",
    url: "https://console.cloud.google.com/eventarc",
  },
  {
    name: "Workflows",
    category: "Integration",
    url: "https://console.cloud.google.com/workflows",
  },
  {
    name: "Cloud Scheduler",
    category: "Integration",
    url: "https://console.cloud.google.com/cloudscheduler",
  },
  {
    name: "Cloud Tasks",
    category: "Integration",
    url: "https://console.cloud.google.com/cloudtasks",
  },

  {
    name: "Artifact Registry",
    category: "DevOps",
    url: artifactRegistryConsoleUrl,
  },
  {
    name: "Cloud Build",
    category: "DevOps",
    url: "https://console.cloud.google.com/cloud-build",
  },
  {
    name: "Infrastructure Manager",
    category: "DevOps",
    url: "https://console.cloud.google.com/infra-manager",
  },

  {
    name: "BigQuery",
    category: "Data Analytics",
    url: "https://console.cloud.google.com/bigquery",
  },
  {
    name: "BigQuery Data Transfer",
    category: "Data Analytics",
    url: "https://console.cloud.google.com/bigquery/transfers",
  },
  {
    name: "Managed Service for Apache Spark (Dataproc Clusters)",
    aliases: ["Dataproc"],
    category: "Data Analytics",
    url: "https://console.cloud.google.com/dataproc/clusters",
  },
  {
    name: "Dataflow",
    category: "Data Analytics",
    url: "https://console.cloud.google.com/dataflow",
  },
  {
    name: "Managed Service for Apache Airflow",
    aliases: ["Composer", "Cloud Composer"],
    category: "Data Analytics",
    url: "https://console.cloud.google.com/composer",
  },
  {
    name: "Data Fusion",
    category: "Data Analytics",
    url: "https://console.cloud.google.com/data-fusion",
  },
  {
    name: "Knowledge Catalog",
    aliases: ["Dataplex", "Dataplex Universal Catalog"],
    category: "Data Analytics",
    url: "https://console.cloud.google.com/dataplex/dp-search",
  },

  {
    name: "Gemini Enterprise Agent Platform",
    aliases: ["Vertex AI"],
    category: "Machine Learning",
    url: "https://console.cloud.google.com/vertex-ai",
  },
  {
    name: "API & Services",
    category: "Billing",
    url: "https://console.cloud.google.com/apis/dashboard",
  },
  {
    name: "API Library",
    category: "Billing",
    url: "https://console.cloud.google.com/apis/library",
  },
  {
    name: "Credentials",
    category: "Billing",
    url: "https://console.cloud.google.com/apis/credentials",
  },
  {
    name: "Billing",
    category: "Billing",
    url: "https://console.cloud.google.com/billing",
  },
  {
    name: "Quotas",
    category: "Billing",
    url: "https://console.cloud.google.com/iam-admin/quotas",
  },
  {
    name: "Budgets & Alerts",
    category: "Billing",
    url: "https://console.cloud.google.com/billing/budgets",
  },
] as const;
