import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { useVpcNetworks } from "./useVpcNetworks";
import { ResourceList } from "../../components/ResourceList";
import { withGoogleAccessToken } from "../../auth/google";

type Props = {
  projectId: string;
};

const VpcNetworkListComponent = (props: Props) => {
  const { networks, isLoading, error } = useVpcNetworks(props.projectId);

  return (
    <ResourceList error={error} isLoading={isLoading}>
      {networks?.map((network) => (
        <List.Item
          key={network.id}
          id={network.id}
          icon={Icon.Globe}
          title={network.name}
          subtitle={`Subnet mode: ${network.subnetworkMode}`}
          keywords={network.keywords}
          actions={
            <ActionPanel>
              <Action.OpenInBrowser url={network.url} />
            </ActionPanel>
          }
        />
      ))}
    </ResourceList>
  );
};

export const VpcNetworkList = withGoogleAccessToken(VpcNetworkListComponent);
