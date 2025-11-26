import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export interface FormRequestError {
  rule: string;
  field: string;
  message?: string | undefined;
  meta: Partial<{
    max: number;
    min: number;
    size: number;
    extnames: string[];
    choices: string[];
  }>;
}

export interface ErrorDescription {
  field: string;
  message: string;
}
