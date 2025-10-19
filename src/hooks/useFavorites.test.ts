import { renderHook, act } from "@testing-library/react";
import { useFavorites } from "./useFavorites";

const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
  writable: true,
});

describe("useFavorites", () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
    localStorageMock.removeItem.mockClear();
    localStorageMock.clear.mockClear();
  });

  it("should toggle favorite status", () => {
    localStorageMock.getItem.mockReturnValue(null);

    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(1);
    });

    expect(result.current.isFavorite(1)).toBe(true);

    act(() => {
      result.current.toggleFavorite(1);
    });

    expect(result.current.isFavorite(1)).toBe(false);
  });

  it("should persist favorites to localStorage", () => {
    localStorageMock.getItem.mockReturnValue(null);

    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(1);
    });

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      "catalog-favorites",
      JSON.stringify([1])
    );
  });
});
