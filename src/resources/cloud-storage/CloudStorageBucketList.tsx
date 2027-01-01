import { useState } from "react";
import { PaginatedResourceList } from "../../components/PaginatedResourceList";
import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { useCloudStorage } from "./useCloudStorage";
import { withGoogleAccessToken } from "../../auth/google";

type Props = {
  projectId: string;
};

const CloudStorageBucketListComponent = (props: Props) => {
  const [searchText, setSearchText] = useState("");
  const { buckets, ...pagination } = useCloudStorage(props.projectId, searchText);

  return (
    <PaginatedResourceList
      searchText={searchText}
      onSearchTextChange={setSearchText}
      {...pagination}
      resourceName="Buckets"
      loadedCount={buckets.length}
    >
      {(loadMoreAction) =>
        buckets.map((bucket) => (
          <List.Item
            key={bucket.id}
            id={bucket.id}
            title={bucket.name}
            icon={Icon.Box}
            accessories={[{ text: bucket.location }].filter((a) => a.text)}
            actions={
              <ActionPanel>
                <Action.OpenInBrowser url={bucket.url} />
                {loadMoreAction}
              </ActionPanel>
            }
          />
        ))
      }
    </PaginatedResourceList>
  );
};

export const CloudStorageBucketList = withGoogleAccessToken(CloudStorageBucketListComponent);
