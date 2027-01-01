import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { useServiceAccounts } from "./useServiceAccounts";
import { ResourceList } from "../../components/ResourceList";
import { withGoogleAccessToken } from "../../auth/google";

type Props = {
  projectId: string;
};

const ServiceAccountListComponent = (props: Props) => {
  const { serviceAccounts, isLoading, error } = useServiceAccounts(props.projectId);

  return (
    <ResourceList error={error} isLoading={isLoading}>
      {serviceAccounts?.map((serviceAccount) => (
        <List.Item
          key={serviceAccount.id}
          id={serviceAccount.id}
          title={serviceAccount.name}
          subtitle={serviceAccount.email}
          keywords={serviceAccount.keywords}
          icon={Icon.Box}
          actions={
            <ActionPanel>
              <Action.OpenInBrowser url={serviceAccount.url} />
            </ActionPanel>
          }
        />
      ))}
    </ResourceList>
  );
};

export const ServiceAccountList = withGoogleAccessToken(ServiceAccountListComponent);
