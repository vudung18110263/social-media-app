import { render, screen } from "@testing-library/react";
import { CreatePost } from "@/components/posts/create-post";
import userEvent from "@testing-library/user-event";

jest.mock("@/hooks/use-posts", () => ({
  useCreatePost: () => ({
    mutate: jest.fn(),
    isPending: false,
  }),
}));

jest.mock("@/store/authStore", () => ({
  useAuthStore: () => ({
    user: {
      id: 1,
      name: "Test User",
      email: "test@test.com",
    },
  }),
}));

jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

test("CreatePost renders without crashing", () => {
  render(<CreatePost />);
  expect(screen.getByPlaceholderText("What's the title of your post?")).toBeInTheDocument();
});

test("allows user to type in input fields", async () => {
  const user = userEvent.setup();
  render(<CreatePost />);

  const titleInput = screen.getByPlaceholderText("What's the title of your post?");
  const contentInput = screen.getByPlaceholderText("What's on your mind?");

  await user.type(titleInput, "My Test Title");
  await user.type(contentInput, "My test content");

  expect(titleInput).toHaveValue("My Test Title");
  expect(contentInput).toHaveValue("My test content");
});

const mockMutate = jest.fn();
const mockUseCreatePost = jest.fn(() => ({
  mutate: mockMutate,
  isPending: false,
}));

test("shows loading state when submitting", () => {
  mockUseCreatePost.mockImplementation(() => ({
    mutate: mockMutate,
    isPending: true, 
  }));

  render(<CreatePost />);

  // button disable
  const submitButton = screen.getByRole("button", { name: /post/i });
  expect(submitButton).toBeDisabled();
});
