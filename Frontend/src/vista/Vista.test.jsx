import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import Vista from "./Vista";
import { localSamples } from "./catalog";
beforeEach(() => {
  localStorage.clear();
  process.env.REACT_APP_BASE_URL = "https://example.test";
  global.fetch = jest
    .fn()
    .mockResolvedValue({
      ok: true,
      json: async () => ({ data: { mobiles: localSamples } }),
    });
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  Element.prototype.scrollIntoView = jest.fn();
});
test("save and search produce a real shortlist", async () => {
  render(<Vista />);
  await screen.findByText("20 devices to explore");
  fireEvent.click(
    screen.getByRole("button", { name: "Save Pixel 6", exact: true }),
  );
  fireEvent.click(screen.getByRole("button", { name: "Saved 1" }));
  expect(screen.getByText("1 devices to explore")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("textbox", { name: "Search devices" }), {
    target: { value: "missing" },
  });
  expect(screen.getByText("Your shortlist is waiting")).toBeInTheDocument();
});
test("compare is bounded at three and renders actual specifications", async () => {
  render(<Vista />);
  await screen.findByText("20 devices to explore");
  const cards = screen.getAllByRole("article");
  for (const card of cards.slice(0, 4))
    fireEvent.click(
      within(card).getByRole("button", { name: "Compare", exact: true }),
    );
  expect(
    screen.getByText("Compare up to three devices. Remove one to add another."),
  ).toBeInTheDocument();
  expect(screen.getByText("3/3")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Compare devices" }));
  expect(screen.getByText("A clearer comparison")).toBeInTheDocument();
  expect(screen.getByRole("table")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Close details" }));
  expect(screen.queryByRole("table")).not.toBeInTheDocument();
});
test("API failure offers explicit offline sample recovery", async () => {
  global.fetch.mockRejectedValue(new Error("Network is unavailable"));
  render(<Vista />);
  await screen.findByRole("alert");
  expect(screen.getByText("Network is unavailable")).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "Browse sample catalog" }),
  );
  expect(screen.getByText("20 devices to explore")).toBeInTheDocument();
  expect(screen.getByText("Sample catalog · offline")).toBeInTheDocument();
});
