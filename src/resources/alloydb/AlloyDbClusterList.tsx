import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { useAlloyDbClusters } from "./useAlloyDbClusters";
import { ResourceList } from "../../components/ResourceList";
import { OpenCloudLoggingAction } from "../../actions/cloud-logging/OpenCloudLoggingAction";
import { OpenCloudAuditLoggingAction } from "../../actions/cloud-logging/OpenCloudAuditLoggingAction";
import { withGoogleAccessToken } from "../../auth/google";

type Props = {
  projectId: string;
};

const AlloyDbClusterListComponent = (props: Props) => {
  const { clusters, isLoading, error } = useAlloyDbClusters(props.projectId);

  return (
    <ResourceList error={error} isLoading={isLoading}>
      {clusters?.map((cluster) => (
        <List.Item
          key={cluster.id}
          id={cluster.id}
          icon={Icon.Box}
          title={cluster.name}
          accessories={[
            { text: cluster.clusterId, tooltip: "Cluster ID" },
            { text: cluster.region, tooltip: "Region" },
            { text: cluster.state, tooltip: "State" },
          ].filter((a) => a.text)}
          actions={
            <ActionPanel>
              <Action.OpenInBrowser url={cluster.url} />
              <Action.CopyToClipboard title="Copy Console URL" content={cluster.url} />
              <OpenCloudLoggingAction target={cluster} />
              <OpenCloudAuditLoggingAction target={cluster} />
            </ActionPanel>
          }
        />
      ))}
    </ResourceList>
  );
};

export const AlloyDbClusterList = withGoogleAccessToken(AlloyDbClusterListComponent);
