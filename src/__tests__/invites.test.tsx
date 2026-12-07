import { fireEvent, render, screen } from "@testing-library/react-native";
import InvitesScreen from "../app/(tabs)/invites";

jest.mock("expo-router", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

jest.mock("../hooks/useCurrentUserId", () => ({
  useCurrentUserId: () => "user-1",
}));

jest.mock("../hooks/useGames", () => ({
  useGames: () => ({
    data: [],
    isLoading: false,
    isRefetching: false,
    refetch: jest.fn(),
  }),
}));

jest.mock("../hooks/useInvitations", () => ({
  useReceivedInvites: () => ({
    data: [],
    isLoading: false,
    error: null,
    isRefetching: false,
    refetch: jest.fn(),
  }),
  useSendInvite: () => ({ mutate: jest.fn(), isPending: false }),
  useAcceptInvite: () => ({ mutate: jest.fn(), isPending: false }),
  useDeclineInvite: () => ({ mutate: jest.fn(), isPending: false }),
}));

// React Native Testing Library v14: render and fireEvent are async, so await them.
describe("Invites screen", () => {
  it("shows the invite form", async () => {
    await render(<InvitesScreen />);

    expect(screen.getByText("Player email")).toBeTruthy();
    expect(screen.getByPlaceholderText("friend@example.com")).toBeTruthy();
  });

  it("keeps the email field above the keyboard (#88)", async () => {
    jest.useFakeTimers();
    await render(<InvitesScreen />);

    const scroll = screen.getByTestId("invites-scroll");
    expect(scroll.props.automaticallyAdjustKeyboardInsets).toBe(true);

    const input = screen.getByPlaceholderText("friend@example.com");
    await fireEvent(input, "focus");
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });
});
