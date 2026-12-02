import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { ErrorDetail } from "../../components/ErrorDetail";
import { artifactRegistryConsoleUrl } from "../../service/constants";
import { useArtifactRegistry } from "./useArtifactRegistry";
import { withGoogleAccessToken } from "../../auth/google";

type Props = {
  projectId: string;
  locationId: string;
};

const ArtifactRegistryRepositoryListComponent = ({ projectId, locationId }: Props) => {
  const { repositories, isLoading, error } = useArtifactRegistry(projectId, locationId);

  if (error) {
    return <ErrorDetail error={error} />;
  }

  const repositoriesUrl = new URL(artifactRegistryConsoleUrl);
  repositoriesUrl.searchParams.set("project", projectId);

  const openRepositoriesList = <Action.OpenInBrowser title="Open Repositories List" url={repositoriesUrl.toString()} />;

  return (
    <List isLoading={isLoading}>
      {!isLoading && repositories?.length === 0 && (
        <List.EmptyView
          title="No repositories in this location"
          actions={<ActionPanel>{openRepositoriesList}</ActionPanel>}
        />
      )}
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
              {openRepositoriesList}
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
};

export const ArtifactRegistryRepositoryList = withGoogleAccessToken(ArtifactRegistryRepositoryListComponent);
