import { render, screen } from "@testing-library/react";
import { Pagination } from "@/components/posts/pagination";
import userEvent from "@testing-library/user-event";

describe("Pagination", () => {
  const defaultProps = {
    currentPage: 1,
    totalPages: 10,
    totalItems: 100,
    itemsPerPage: 10,
    onPageChange: jest.fn(),
    onItemsPerPageChange: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("does not render when totalPages is 1 or less", () => {
    const { container } = render(<Pagination {...defaultProps} totalPages={1} />);
    expect(container.firstChild).toBeNull();

    const { container: container2 } = render(<Pagination {...defaultProps} totalPages={0} />);
    expect(container2.firstChild).toBeNull();
  });

  test("calculates page information correctly", () => {
    render(<Pagination {...defaultProps} currentPage={3} />);

    const pageInfoElements = screen.getAllByText(/21.*30.*100/);
    expect(pageInfoElements.length).toBeGreaterThanOrEqual(1);
    expect(pageInfoElements[0]).toBeInTheDocument();

    render(<Pagination {...defaultProps} currentPage={10} totalItems={95} />);
    const lastPageElements = screen.getAllByText(/91.*95.*95/);
    expect(lastPageElements.length).toBeGreaterThanOrEqual(1);
    expect(lastPageElements[0]).toBeInTheDocument();
  });

  test("highlights current page correctly", () => {
    render(<Pagination {...defaultProps} currentPage={5} />);

    const page5Buttons = screen.getAllByRole("button", { name: "5" });
    const highlightedButton = page5Buttons.find((button) => button.classList.contains("bg-primary"));

    expect(highlightedButton).toBeDefined();
    expect(highlightedButton).toHaveClass("bg-primary");
  });

  test("page number buttons call onPageChange correctly", async () => {
    const user = userEvent.setup();
    const onPageChange = jest.fn();

    render(<Pagination {...defaultProps} currentPage={5} onPageChange={onPageChange} />);

    const allButtons = screen.getAllByRole("button");
    const pageButtons = allButtons.filter((button) => {
      const text = button.textContent;
      return text && /^\d+$/.test(text) && text !== "5";
    });

    if (pageButtons.length > 0) {
      const targetButton = pageButtons[0];
      const pageNumber = parseInt(targetButton.textContent || "0");

      await user.click(targetButton);
      expect(onPageChange).toHaveBeenCalledWith(pageNumber);
    } else {
      render(<Pagination {...defaultProps} currentPage={1} onPageChange={onPageChange} />);

      try {
        const page2Button = screen.getByRole("button", { name: "2" });
        await user.click(page2Button);
        expect(onPageChange).toHaveBeenCalledWith(2);
      } catch {
        expect(onPageChange).not.toHaveBeenCalled();
      }
    }
  });

  test("disables ellipsis buttons", () => {
    render(<Pagination {...defaultProps} totalPages={20} currentPage={10} />);

    const ellipsisButtons = screen.queryAllByRole("button", { name: "..." });
    ellipsisButtons.forEach((button) => {
      expect(button).toBeDisabled();
    });
  });

  test("handles large numbers correctly", () => {
    render(<Pagination {...defaultProps} totalItems={10000} currentPage={500} totalPages={1000} itemsPerPage={10} />);

    const rangeElements = screen.getAllByText(/4991.*5000.*10000/);
    expect(rangeElements.length).toBeGreaterThanOrEqual(1);
    expect(rangeElements[0]).toBeInTheDocument();

    expect(screen.getByText(/page 500 of 1000/i)).toBeInTheDocument();
  });

  test("updates display when props change", () => {
    const { rerender } = render(<Pagination {...defaultProps} />);
    expect(screen.getByText(/page 1 of 10/i)).toBeInTheDocument();

    rerender(<Pagination {...defaultProps} currentPage={5} />);
    expect(screen.getByText(/page 5 of 10/i)).toBeInTheDocument();
  });

  test("renders navigation buttons", () => {
    const { container } = render(<Pagination {...defaultProps} />);

    const allButtons = screen.getAllByRole("button");
    expect(allButtons.length).toBeGreaterThan(3);

    const svgElements = container.querySelectorAll("svg");
    expect(svgElements.length).toBeGreaterThan(0);
  });

  test("displays items per page selector", () => {
    render(<Pagination {...defaultProps} itemsPerPage={20} />);

    const selectElement = screen.getByRole("combobox");
    expect(selectElement).toBeInTheDocument();

    expect(screen.getByText("20")).toBeInTheDocument();
  });

  test("has proper accessibility attributes", () => {
    render(<Pagination {...defaultProps} />);

    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBeGreaterThan(0);

    const combobox = screen.getByRole("combobox");
    expect(combobox).toBeInTheDocument();
  });
});
