import groupBy from "lodash.groupby";

// import { TDictionary } from "@/lib/langs";
import { ErrorDescription, FormRequestError } from "@/types";

export const getErrorDescription = (
  err: FormRequestError
  // dic: TDictionary
) => {
  switch (err.rule) {
    // Here goes all rules whith params 'field' or no params
    // case "email":
    //   return;
    // case "required":
    //   return;
    // case "mobile":
    //   return;
    // case "database.exists":
    //   return;
    case "database.unique":
      return "{field} a déja été utilisé".replace("{field}", err.field);
    // case "invalid":
    //   return;
    // case "expired":
    //   return;
    // case "date":
    //   return;
    // case "file.extname":
    //   return;
    // case "file.size":
    //   return;
    // case "maxLength":
    //   return;
    // case "minLength":
    //   return;
    // case "max":
    //   return;
    // case "min":
    //   return;
    // case "fixedLength":
    //   return;
    // case "enum":
    //   return;
    default:
      return "Une erreur inattendue s'est produite.";
  }
};

export const parseErrors = (
  errors: FormRequestError[]
): {
  [key: string]: ErrorDescription[];
} => {
  return groupBy(
    errors.map((err) => ({
      field: err.field,
      message: getErrorDescription(err),
    })),
    "field"
  );
};
