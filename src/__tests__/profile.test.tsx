import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { Alert } from "react-native";

import ProfileScreen from "@/app/(tabs)/profile";
import { ThemeContext } from "@/lib/themeContext";

const mockGetUser = jest.fn();
const mockMaybeSingle = jest.fn();
const mockUpsert = jest.fn();

jest.mock("@/lib/supabase", () => ({
  getSupabase: () => mockSupabase,
}));

jest.mock("expo-image-picker", () => ({
  requestCameraPermissionsAsync: jest.fn(),
  launchCameraAsync: jest.fn(),
  launchImageLibraryAsync: jest.fn(),
}));

const mockSupabase = {
  auth: {
    getUser: mockGetUser,
    signOut: jest.fn(),
  },
  from: jest.fn(() => ({
    select: jest.fn(() => ({
      eq: jest.fn(() => ({
        maybeSingle: mockMaybeSingle,
      })),
    })),
    upsert: mockUpsert,
  })),
  functions: {
    invoke: jest.fn(),
  },
};

const renderProfile = async () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: Infinity,
      },
      mutations: {
        retry: false,
        gcTime: Infinity,
      },
    },
  });

  return await render(
    <QueryClientProvider client={queryClient}>
      <ProfileScreen />
    </QueryClientProvider>,
  );
};

beforeEach(() => {
  jest.clearAllMocks();

  jest.spyOn(Alert, "alert").mockImplementation(() => {});

  mockGetUser.mockResolvedValue({
    data: {
      user: {
        id: "test-user",
        email: "tester@example.com",
      },
    },
    error: null,
  });

  mockMaybeSingle.mockResolvedValue({
    data: {
      username: "Tester",
      bio: "Ready to play.",
      avatar_url: null,
    },
    error: null,
  });

  mockUpsert.mockResolvedValue({
    error: null,
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("profile screen displays user information", async () => {
  await renderProfile();

  expect(await screen.findByText("Tester")).toBeOnTheScreen();
  expect(screen.getByText("About Me")).toBeOnTheScreen();
  expect(screen.getByText("Account")).toBeOnTheScreen();
  expect(screen.getByText("tester@example.com")).toBeOnTheScreen();
  expect(screen.getByText("Ready to play.")).toBeOnTheScreen();
  expect(screen.getByText("Edit Profile")).toBeOnTheScreen();
  expect(screen.getByText("Sign Out")).toBeOnTheScreen();
  expect(screen.getByText("Delete Account")).toBeOnTheScreen();
});

test("edit profile displays existing username and bio", async () => {
  await renderProfile();

  await fireEvent.press(await screen.findByText("Edit Profile"));

  expect(screen.getByDisplayValue("Tester")).toBeOnTheScreen();
  expect(screen.getByDisplayValue("Ready to play.")).toBeOnTheScreen();
  expect(screen.getByText("Save Changes")).toBeOnTheScreen();
});

test("profile rejects an empty username", async () => {
  await renderProfile();

  await fireEvent.press(await screen.findByText("Edit Profile"));

  await fireEvent.changeText(
    screen.getByPlaceholderText("Enter your username"),
    " ",
  );

  await fireEvent.press(screen.getByText("Save Changes"));

  expect(Alert.alert).toHaveBeenCalledWith(
    "Missing Username",
    "Please enter a username.",
  );

  expect(mockUpsert).not.toHaveBeenCalled();
});

test("profile saves updated username and bio", async () => {
  await renderProfile();

  await fireEvent.press(await screen.findByText("Edit Profile"));

  await fireEvent.changeText(
    screen.getByPlaceholderText("Enter your username"),
    "Tester Updated",
  );

  await fireEvent.changeText(
    screen.getByPlaceholderText("Tell other players about yourself"),
    "I enjoy basketball.",
  );

  await fireEvent.press(screen.getByText("Save Changes"));

  await waitFor(() => {
    expect(mockUpsert).toHaveBeenCalledWith({
      id: "test-user",
      username: "Tester Updated",
      bio: "I enjoy basketball.",
    });
  });

  expect(await screen.findByText("Tester Updated")).toBeOnTheScreen();
  expect(screen.getByText("I enjoy basketball.")).toBeOnTheScreen();

  expect(Alert.alert).toHaveBeenCalledWith(
    "Success",
    "Your profile has been updated.",
  );
});

test("cancelling profile editing preserves existing information", async () => {
  await renderProfile();

  await fireEvent.press(await screen.findByText("Edit Profile"));

  await fireEvent.changeText(
    screen.getByPlaceholderText("Enter your username"),
    "Unsaved Username",
  );

  await fireEvent.press(screen.getByText("Cancel"));

  expect(screen.getByText("Tester")).toBeOnTheScreen();
  expect(screen.getByText("Ready to play.")).toBeOnTheScreen();
  expect(mockUpsert).not.toHaveBeenCalled();
});

test("profile rejects a duplicate username", async () => {
  mockUpsert.mockResolvedValue({
    error: { code: "23505" },
  });

  await renderProfile();

  await fireEvent.press(await screen.findByText("Edit Profile"));

  await fireEvent.changeText(
    screen.getByPlaceholderText("Enter your username"),
    "Existing Username",
  );

  await fireEvent.press(screen.getByText("Save Changes"));

  await waitFor(() => {
    expect(Alert.alert).toHaveBeenCalledWith(
      "Username Unavailable",
      "This username is already taken.",
    );
  });

  expect(screen.getByText("Save Changes")).toBeOnTheScreen();
});

test("delete account requires confirmation", async () => {
  await renderProfile();

  await fireEvent.press(await screen.findByText("Delete Account"));

  expect(Alert.alert).toHaveBeenCalledWith(
    "Delete Account",
    expect.stringContaining("This action cannot be undone."),
    expect.arrayContaining([
      expect.objectContaining({
        text: "Cancel",
        style: "cancel",
      }),
      expect.objectContaining({
        text: "Delete Account",
        style: "destructive",
      }),
    ]),
  );

  expect(mockSupabase.functions.invoke).not.toHaveBeenCalled();
});

test("dark mode switch calls setDarkMode", async () => {
  const setDarkMode = jest.fn();
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });

  await render(
    <ThemeContext.Provider value={{ isDark: false, setDarkMode }}>
      <QueryClientProvider client={queryClient}>
        <ProfileScreen />
      </QueryClientProvider>
    </ThemeContext.Provider>,
  );

  const toggle = await screen.findByLabelText("Dark mode");
  await fireEvent(toggle, "valueChange", true);

  expect(setDarkMode).toHaveBeenCalledWith(true);
});
