import "@testing-library/jest-dom/vitest";
import React from "react";
import { vi } from "vitest";

vi.mock("next/image", () => ({
  default: (
    props: React.ImgHTMLAttributes<HTMLImageElement> & {
      priority?: boolean;
      fill?: boolean;
    }
  ) => {
    const imgProps = { ...props };
    delete imgProps.priority;
    delete imgProps.fill;
    return React.createElement("img", {
      ...imgProps,
      alt: imgProps.alt ?? "",
    });
  },
}));

if (typeof Element !== "undefined" && !Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = vi.fn();
}
