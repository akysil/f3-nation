import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FullImageModal } from "@acme/ui/full-image-modal";
import { QRCodeModal } from "@acme/ui/qr-code-modal";

// jsdom does no layout, so these check the classes that keep the centered
// title clear of the absolutely positioned close button.
describe("dialog title spacing", () => {
  afterEach(cleanup);

  it("reserves room for the close button beside the QR code title", () => {
    render(
      <QRCodeModal
        closeModal={vi.fn()}
        data={{
          url: "https://example.com",
          fileName: "qr.png",
          title: "Link to current map location",
        }}
      />,
    );

    expect(
      screen.getByRole("heading", {
        name: "Link to current map location QR Code",
      }),
    ).toHaveClass("px-8", "text-center");
  });

  it("reserves room for the close button beside the full image title", () => {
    const title = "The Really Long Workout Location Name at the Old Mill";
    render(
      <FullImageModal
        closeModal={vi.fn()}
        data={{
          title,
          src: "https://example.com/ao.png",
          fallbackSrc: "https://example.com/fallback.png",
          alt: title,
        }}
      />,
    );

    expect(screen.getByRole("heading", { name: title })).toHaveClass(
      "px-8",
      "text-center",
    );
  });
});
