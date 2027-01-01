import { ActionPanel, Action, Icon, List } from "@raycast/api";
import { useLoadBalancers } from "./useLoadBalancers";
import { ErrorDetail } from "../../components/ErrorDetail";
import { withGoogleAccessToken } from "../../auth/google";

type Props = {
  projectId: string;
};

const LoadBalancerListComponent = ({ projectId }: Props) => {
  const { resources, isLoading, error } = useLoadBalancers(projectId);

  if (error) {
    return <ErrorDetail error={error} />;
  }

  return (
    <List isLoading={isLoading} searchBarPlaceholder="Search load balancers...">
      {resources?.map((resource) => (
        <List.Item
          key={resource.id}
          title={resource.name}
          subtitle={resource.IPAddress}
          icon={Icon.Box}
          accessories={[
            { text: resource.region },
            { text: resource.IPProtocol },
            { text: resource.loadBalancingScheme },
          ].filter((a) => a.text)}
          actions={
            <ActionPanel>
              <Action.OpenInBrowser
                title={resource.opensForwardingRulesList ? "Open Forwarding Rules List" : "Open Load Balancer"}
                url={resource.url}
              />
              <Action.CopyToClipboard title="Copy IP Address" content={resource.IPAddress} />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
};

export const LoadBalancerList = withGoogleAccessToken(LoadBalancerListComponent);
