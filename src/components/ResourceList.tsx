import { Action, ActionPanel, Icon, List, useNavigation } from "@raycast/api";
import { useContext, useEffect, useRef } from "react";
import { GoogleAuthenticationContext } from "../auth/GoogleAuthenticationContext";
import { isGoogleAuthenticationError } from "../auth/GoogleAuthenticationError";
import { ErrorDetail } from "./ErrorDetail";

type Props = List.Props & {
  error?: Error;
  onSignIn?: () => Promise<void>;
  onRetry?: () => Promise<void>;
};

export const ResourceList = ({ error, onSignIn, onRetry, children, ...props }: Props) => {
  const recoverSession = useContext(GoogleAuthenticationContext);
  const signIn = onSignIn ?? recoverSession;
  if (error && (!isGoogleAuthenticationError(error) || !signIn)) {
    return <ErrorDetail error={error} onRetry={onRetry} />;
  }

  return (
    <List {...props}>
      {error && signIn && <SignInItem error={error} onSignIn={signIn} onRetry={onRetry} />}
      {children}
    </List>
  );
};

type SignInProps = {
  error: Error;
  onSignIn: () => Promise<void>;
  onRetry?: () => Promise<void>;
};

export const SignInItem = ({ error, onSignIn, onRetry }: SignInProps) => {
  const { push, pop } = useNavigation();
  const opened = useRef(false);

  useEffect(() => {
    // Esc dismisses only the detail. Don't reopen it on subsequent list renders.
    if (opened.current) return;
    opened.current = true;
    const fromDetail = (action: () => Promise<void>) => async () => {
      pop();
      await action();
    };
    push(<ErrorDetail error={error} onSignIn={fromDetail(onSignIn)} onRetry={onRetry && fromDetail(onRetry)} />);
  }, [error, onSignIn, onRetry, push, pop]);

  return (
    <List.Item
      title="Sign in to Google"
      subtitle="Authentication required to load resources"
      icon={Icon.Person}
      actions={
        <ActionPanel>
          <Action title="Sign in to Google" icon={Icon.Person} onAction={onSignIn} />
          {onRetry && <Action title="Retry" icon={Icon.ArrowClockwise} onAction={onRetry} />}
        </ActionPanel>
      }
    />
  );
};
