import { Action, ActionPanel, Detail, Icon } from "@raycast/api";
import { useContext } from "react";
import { isGoogleAuthenticationError } from "../auth/GoogleAuthenticationError";
import { GoogleAuthenticationContext } from "../auth/GoogleAuthenticationContext";

type Props = {
  error: Error;
  onRetry?: () => Promise<void>;
  onSignIn?: () => Promise<void>;
};

export const ErrorDetail = ({ error, onRetry, onSignIn }: Props) => {
  const needsSignIn = isGoogleAuthenticationError(error);
  const recoverSession = useContext(GoogleAuthenticationContext);
  const signIn = onSignIn ?? (needsSignIn ? recoverSession : undefined);
  const markdown = `
# ${signIn ? "Google Sign-In" : "Error Fetching Data"}

**Message:**
${error.message}

${signIn ? "Press Enter to sign in to Google or Esc to return to the list." : "Please make sure you have authenticated and selected the right project."}
  `;
  return (
    <Detail
      markdown={markdown.trim()}
      actions={
        signIn || onRetry ? (
          <ActionPanel>
            {signIn && <Action title="Sign in to Google" icon={Icon.Person} onAction={signIn} />}
            {onRetry && <Action title="Retry" icon={Icon.ArrowClockwise} onAction={onRetry} />}
          </ActionPanel>
        ) : undefined
      }
    />
  );
};
