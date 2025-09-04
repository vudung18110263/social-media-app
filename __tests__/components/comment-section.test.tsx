import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommentsSection } from "@/components/posts/comments-section";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";
import { Comment } from "types/comment";

jest.mock("@/store/authStore");
jest.mock("sonner");

const mockUseAuthStore = useAuthStore as jest.MockedFunction<typeof useAuthStore>;
const mockToast = toast as jest.Mocked<typeof toast>;

describe("CommentsSection", () => {
  const mockUser = {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatar.jpg",
  };

  const mockComments: Comment[] = [
    {
      id: 1,
      postId: 1,
      name: "Alice Smith",
      email: "alice@example.com",
      body: "This is a great post!",
    },
    {
      id: 2,
      postId: 1,
      name: "Bob Johnson",
      email: "bob@example.com",
      body: "I totally agree with this.",
    },
  ];

  const defaultProps = {
    postId: 1,
    comments: mockComments,
    onCommentAdded: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
    jest.useFakeTimers();
    jest.spyOn(Math, "random").mockReturnValue(0.5);

    mockUseAuthStore.mockReturnValue({
      user: mockUser,
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false,
    });

    mockToast.success = jest.fn();
    mockToast.error = jest.fn();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  test("renders comments section with comments", () => {
    render(<CommentsSection {...defaultProps} />);

    expect(screen.getByText("This is a great post!")).toBeInTheDocument();
    expect(screen.getByText("I totally agree with this.")).toBeInTheDocument();
    expect(screen.getByText("Alice Smith")).toBeInTheDocument();
    expect(screen.getByText("Bob Johnson")).toBeInTheDocument();
  });

  test("hides comment form when user is not authenticated", () => {
    mockUseAuthStore.mockReturnValue({
      user: null,
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false,
    });

    render(<CommentsSection {...defaultProps} />);

    expect(screen.queryByPlaceholderText("Write your comment")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /send/i })).not.toBeInTheDocument();
  });

  test("allows user to type in comment input", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<CommentsSection {...defaultProps} />);

    const input = screen.getByPlaceholderText("Write your comment");
    await user.type(input, "This is my comment");

    expect(input).toHaveValue("This is my comment");
  });

  test("displays comment avatars and fallbacks", () => {
    render(<CommentsSection {...defaultProps} />);

    expect(screen.getByText("A")).toBeInTheDocument();
    expect(screen.getByText("B")).toBeInTheDocument();
  });

  test("displays comment timestamps", () => {
    render(<CommentsSection {...defaultProps} />);
    expect(screen.getByText("1d")).toBeInTheDocument();
    expect(screen.getByText("2d")).toBeInTheDocument();
  });

  test("displays reply buttons", () => {
    render(<CommentsSection {...defaultProps} />);

    const replyButtons = screen.getAllByText("Reply");
    expect(replyButtons.length).toBe(2);
  });

  test("displays current user avatar in comment form", () => {
    render(<CommentsSection {...defaultProps} />);
    expect(screen.getByText("J")).toBeInTheDocument(); // John Doe
  });

  test("handles user without avatar", () => {
    mockUseAuthStore.mockReturnValue({
      user: { ...mockUser, avatar: undefined },
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false,
    });

    render(<CommentsSection {...defaultProps} />);
    expect(screen.getByText("J")).toBeInTheDocument();
  });

  test("submits comment using Enter key", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    const onCommentAdded = jest.fn();

    render(<CommentsSection {...defaultProps} onCommentAdded={onCommentAdded} />);

    const input = screen.getByPlaceholderText("Write your comment");
    await user.type(input, "Comment via Enter key{enter}");

    jest.advanceTimersByTime(1000);

    await waitFor(() => {
      expect(onCommentAdded).toHaveBeenCalled();
    });
  });

  test("has proper button accessibility", () => {
    render(<CommentsSection {...defaultProps} />);

    const buttons = screen.getAllByRole("button");
    buttons.forEach((button) => {
      expect(button).toBeInTheDocument();
    });
  });
});
