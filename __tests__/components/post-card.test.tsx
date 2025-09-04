import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PostCard } from "@/components/posts/post-card";
import { useAuthStore } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";
import { useComments } from "hooks/use-comments";
import { Post } from "types/post";

jest.mock("@/store/authStore");
jest.mock("@/store/modalStore");
jest.mock("@/hooks/use-comments");

const mockUseAuthStore = useAuthStore as jest.MockedFunction<typeof useAuthStore>;
const mockUseModalStore = useModalStore as jest.MockedFunction<typeof useModalStore>;
const mockUseComments = useComments as jest.MockedFunction<typeof useComments>;

describe("PostCard", () => {
  const mockUser = {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatar.jpg",
  };

  const mockPost: Post = {
    id: 1,
    title: "Test Post Title",
    body: "This is a test post body content.",
    userId: 1,
    user: {
      id: 1,
      name: "Jane Smith",
      email: "jane@example.com",
      username: "janesmith",
      phone: "123-456-7890",
      website: "janesmith.com",
      company: {
        name: "Jane Co.",
      },
    },
  };

  const mockComments = [
    {
      id: 1,
      postId: 1,
      name: "Alice",
      email: "alice@example.com",
      body: "Great post!",
    },
  ];

  const defaultProps = {
    post: mockPost,
    onPostClick: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseAuthStore.mockReturnValue({
      user: mockUser,
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false,
    });

    mockUseModalStore.mockReturnValue({
      openLogin: jest.fn(),
      closeLogin: jest.fn(),
      isLoginOpen: false,
    });

    mockUseComments.mockReturnValue({
      data: mockComments,
      isLoading: false,
      error: null,
    } as any);

    jest.spyOn(Math, "random").mockReturnValue(0.5);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders post card with basic content", () => {
    render(<PostCard {...defaultProps} />);

    expect(screen.getByText("✨ Test Post Title ✨")).toBeInTheDocument();
    expect(screen.getByText("This is a test post body content.")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();
  });

  test("shows like count and comment count", () => {
    render(<PostCard {...defaultProps} />);

    expect(screen.getByText("26")).toBeInTheDocument();
    expect(screen.getByText("1 comments")).toBeInTheDocument();
  });

  test("handles like button click when authenticated", async () => {
    const user = userEvent.setup();
    render(<PostCard {...defaultProps} />);

    const buttons = screen.getAllByRole("button");
    const likeButton = buttons.find((button) => {
      const text = button.textContent;
      const hasHeartIcon = button.querySelector("svg");
      return text?.includes("Like") && hasHeartIcon;
    });
    if (!likeButton) throw new Error("Like button not found");

    await user.click(likeButton);
    expect(screen.getByText("27")).toBeInTheDocument();
  });

  test("opens login modal when unauthenticated user clicks like", async () => {
    const user = userEvent.setup();
    const openLogin = jest.fn();

    mockUseAuthStore.mockReturnValue({
      user: null,
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false,
    });

    mockUseModalStore.mockReturnValue({
      openLogin,
      closeLogin: jest.fn(),
      isLoginOpen: false,
    });

    render(<PostCard {...defaultProps} />);

    const buttons = screen.getAllByRole("button");
    const likeButton = buttons.find((button) => {
      const text = button.textContent;
      const hasHeartIcon = button.querySelector("svg");
      return text?.includes("Like") && hasHeartIcon;
    });

    if (!likeButton) throw new Error("Like button not found");
    await user.click(likeButton);

    expect(openLogin).toHaveBeenCalled();
  });

  test("calls onPostClick when post title is clicked", async () => {
    const user = userEvent.setup();
    const onPostClick = jest.fn();

    render(<PostCard {...defaultProps} onPostClick={onPostClick} />);

    const title = screen.getByText("✨ Test Post Title ✨");
    await user.click(title);

    expect(onPostClick).toHaveBeenCalledWith(1);
  });

  test("calls onPostClick when comment input is clicked", async () => {
    const user = userEvent.setup();
    const onPostClick = jest.fn();

    render(<PostCard {...defaultProps} onPostClick={onPostClick} />);

    const commentInput = screen.getByPlaceholderText("Write your comment");
    await user.click(commentInput);

    expect(onPostClick).toHaveBeenCalledWith(1);
  });

  test("shows see more button for long text", () => {
    const longPost = {
      ...mockPost,
      body: "A".repeat(200),
    };

    render(<PostCard {...defaultProps} post={longPost} />);

    expect(screen.getByText("...see more")).toBeInTheDocument();
  });

  test("toggles text expansion", async () => {
    const user = userEvent.setup();
    const longPost = {
      ...mockPost,
      body: "A".repeat(200),
    };

    render(<PostCard {...defaultProps} post={longPost} />);

    const seeMoreButton = screen.getByText("...see more");
    await user.click(seeMoreButton);

    expect(screen.getByText("see less")).toBeInTheDocument();
  });

  test("does not show see more for short text", () => {
    const shortPost = {
      ...mockPost,
      body: "Short text",
    };

    render(<PostCard {...defaultProps} post={shortPost} />);

    expect(screen.queryByText("...see more")).not.toBeInTheDocument();
  });

  test("displays latest comment when available", () => {
    render(<PostCard {...defaultProps} />);

    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Great post!")).toBeInTheDocument();
  });

  test("does not display comment section when no comments", () => {
    mockUseComments.mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    } as any);

    render(<PostCard {...defaultProps} />);

    expect(screen.queryByText("Alice")).not.toBeInTheDocument();
    expect(screen.getByText("0 comments")).toBeInTheDocument();
  });

  test("comment button calls onPostClick", async () => {
    const user = userEvent.setup();
    const onPostClick = jest.fn();

    render(<PostCard {...defaultProps} onPostClick={onPostClick} />);

    const commentButton = screen.getByRole("button", { name: /comment/i });
    await user.click(commentButton);

    expect(onPostClick).toHaveBeenCalledWith(1);
  });

  test("handles post without user data", () => {
    const postWithoutUser = {
      ...mockPost,
      user: undefined,
    };

    render(<PostCard {...defaultProps} post={postWithoutUser} />);

    expect(screen.getByText("User 1")).toBeInTheDocument();
    expect(screen.getByText("U")).toBeInTheDocument();
  });

  test("handles like count changes correctly", async () => {
    const user = userEvent.setup();
    render(<PostCard {...defaultProps} />);

    const buttons = screen.getAllByRole("button");
    const likeButton = buttons.find((button) => {
      const text = button.textContent;
      const hasHeartIcon = button.querySelector("svg");
      return text?.includes("Like") && hasHeartIcon;
    });

    if (!likeButton) throw new Error("Like button not found");

    await user.click(likeButton);
    expect(screen.getByText("27")).toBeInTheDocument();

    await user.click(likeButton);
    expect(screen.getByText("26")).toBeInTheDocument();
  });

  test("has proper card structure", () => {
    const { container } = render(<PostCard {...defaultProps} />);

    expect(container.querySelector(".hover\\:shadow-md")).toBeInTheDocument();
    expect(container.querySelector(".bg-white")).toBeInTheDocument();
  });

  test("displays reaction emojis", () => {
    render(<PostCard {...defaultProps} />);

    expect(screen.getByText("👍")).toBeInTheDocument();
    expect(screen.getByText("❤️")).toBeInTheDocument();
    expect(screen.getByText("👏")).toBeInTheDocument();
  });
});
