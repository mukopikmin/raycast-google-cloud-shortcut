import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { ResourceList } from "../../components/ResourceList";
import { useArtifactRegistry } from "./useArtifactRegistry";
import { withGoogleAccessToken } from "../../auth/google";

type Props = {
  projectId: string;
  locationId: string;
};

const ArtifactRegistryRepositoryListComponent = ({ projectId, locationId }: Props) => {
  const { repositories, isLoading, error } = useArtifactRegistry(projectId, locationId);

  return (
    <ResourceList error={error} isLoading={isLoading}>
      {repositories?.map((repo) => (
        <List.Item
          key={`${repo.location}/${repo.name}`}
          id={`${repo.location}/${repo.name}`}
          title={repo.name}
          subtitle={repo.description || undefined}
          icon={Icon.Box}
          accessories={[{ text: repo.location }, { text: repo.format }].filter((a) => a.text)}
          actions={
            <ActionPanel>
              <Action.OpenInBrowser url={repo.url} />
            </ActionPanel>
          }
        />
      ))}
    </ResourceList>
  );
};

export const ArtifactRegistryRepositoryList = withGoogleAccessToken(ArtifactRegistryRepositoryListComponent);
