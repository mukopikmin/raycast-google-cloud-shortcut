import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { useCloudTasks } from "./useCloudTasks";
import { ResourceList } from "../../components/ResourceList";
import { withGoogleAccessToken } from "../../auth/google";

type Props = {
  projectId: string;
  locationId: string;
};

const CloudTasksQueueListComponent = (props: Props) => {
  const { queues, isLoading, error } = useCloudTasks(props.projectId, props.locationId);

  return (
    <ResourceList error={error} isLoading={isLoading}>
      {queues?.map((queue) => (
        <List.Item
          key={queue.name}
          id={queue.name}
          title={queue.name}
          icon={Icon.Box}
          accessories={[{ text: queue.region }].filter((a) => a.text)}
          actions={
            <ActionPanel>
              <Action.OpenInBrowser url={queue.url} />
            </ActionPanel>
          }
        />
      ))}
    </ResourceList>
  );
};

export const CloudTasksQueueList = withGoogleAccessToken(CloudTasksQueueListComponent);
