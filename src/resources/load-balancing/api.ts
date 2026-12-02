import { fetchGoogleApi } from "../../auth/api";
import { ForwardingRule, LoadBalancerResource } from "./types";

type ForwardingRuleResponse = {
  id: string;
  name: string;
  IPAddress: string;
  IPProtocol: string;
  portRange?: string;
  ports?: string[];
  target?: string;
  backendService?: string;
  region?: string;
  loadBalancingScheme: string;
  selfLink: string;
};

type AggregatedForwardingRulesResponse = {
  items?: {
    [key: string]: {
      forwardingRules?: ForwardingRuleResponse[];
    };
  };
};

type TargetProxyResponse = {
  urlMap?: string;
};

const applicationLoadBalancerTargets = ["/targetHttpProxies/", "/targetHttpsProxies/", "/targetGrpcProxies/"];
const loadBalancerTargets = [
  ...applicationLoadBalancerTargets,
  "/targetSslProxies/",
  "/targetTcpProxies/",
  "/targetPools/",
];

const forwardingRulesConsoleUrl = (projectId: string): string => {
  return `https://console.cloud.google.com/loadbalancing/advanced/forwardingRules/list?project=${projectId}`;
};

const getResourceId = (resourceNameOrUrl: string | undefined): string | undefined => {
  return resourceNameOrUrl?.split("/").pop();
};

const normalizeComputeApiUrl = (resourceNameOrUrl: string): string => {
  if (/^https?:\/\//.test(resourceNameOrUrl)) {
    return resourceNameOrUrl;
  }

  return `https://compute.googleapis.com/compute/v1/${resourceNameOrUrl}`;
};

const isLoadBalancerForwardingRule = (rule: ForwardingRuleResponse): boolean => {
  return Boolean(rule.backendService || loadBalancerTargets.some((targetType) => rule.target?.includes(targetType)));
};

const isApplicationLoadBalancerForwardingRule = (rule: ForwardingRuleResponse): boolean => {
  return applicationLoadBalancerTargets.some((targetType) => rule.target?.includes(targetType));
};

const getApplicationLoadBalancerName = async (
  rule: ForwardingRuleResponse,
  accessToken: string,
): Promise<string | undefined> => {
  if (!rule.target) {
    return undefined;
  }

  try {
    const targetProxy = await fetchGoogleApi<TargetProxyResponse>(normalizeComputeApiUrl(rule.target), accessToken);
    return getResourceId(targetProxy.urlMap);
  } catch {
    return undefined;
  }
};

const createApplicationLoadBalancerConsoleUrl = async (
  rule: ForwardingRuleResponse,
  region: string,
  projectId: string,
  accessToken: string,
): Promise<string | undefined> => {
  const loadBalancerName = await getApplicationLoadBalancerName(rule, accessToken);
  if (!loadBalancerName) return undefined;

  const encodedLoadBalancerName = encodeURIComponent(loadBalancerName);

  return region === "global"
    ? `https://console.cloud.google.com/net-services/loadbalancing/details/httpAdvanced/${encodedLoadBalancerName}?project=${projectId}`
    : `https://console.cloud.google.com/net-services/loadbalancing/details/regional/${region}/${encodedLoadBalancerName}?project=${projectId}`;
};

export const listLoadBalancers = async (projectId: string, accessToken: string): Promise<LoadBalancerResource[]> => {
  return listForwardingRules(projectId, accessToken);
};

const listForwardingRules = async (projectId: string, accessToken: string): Promise<ForwardingRule[]> => {
  const body = await fetchGoogleApi<AggregatedForwardingRulesResponse>(
    `https://compute.googleapis.com/compute/v1/projects/${projectId}/aggregated/forwardingRules`,
    accessToken,
  );

  const rules: ForwardingRule[] = [];

  if (body.items) {
    for (const regionKey in body.items) {
      const regionData = body.items[regionKey];
      if (regionData.forwardingRules) {
        for (const rule of regionData.forwardingRules) {
          if (!isLoadBalancerForwardingRule(rule)) continue;

          const region = regionKey.split("/").pop() ?? "global";
          const detailsUrl = isApplicationLoadBalancerForwardingRule(rule)
            ? await createApplicationLoadBalancerConsoleUrl(rule, region, projectId, accessToken)
            : undefined;

          rules.push({
            type: "forwardingRule",
            id: rule.id,
            name: rule.name,
            IPAddress: rule.IPAddress,
            IPProtocol: rule.IPProtocol,
            portRange: rule.portRange,
            ports: rule.ports,
            target: rule.target,
            region: region,
            loadBalancingScheme: rule.loadBalancingScheme,
            url: detailsUrl ?? forwardingRulesConsoleUrl(projectId),
            opensForwardingRulesList: detailsUrl === undefined,
          });
        }
      }
    }
  }

  return rules;
};
