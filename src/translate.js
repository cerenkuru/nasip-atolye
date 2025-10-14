import i18next, { t } from "i18next";
import { Languages } from "../src/index.d.ts";

export const getBaseLanguage = (language = i18next.language) => {
  return language.split("_")[0];
};
export const objectKeys = (o) => Object.keys(o);

export const getT = (label) => {
  // const lang = getActiveLanguage();
  if (typeof label === "undefined") return "";
  if (typeof label === "string") return t(label);

  const labelKey = label[Languages.en]
    ? label[Languages.en]
    : label[Languages["en_GB"]];

  objectKeys(label).forEach((key) => {
    if (label[key] && labelKey) {
      i18next.addResource(key, "translation", labelKey, label[key]);
    }
  });

  return t(labelKey ?? "(missing translation)");
};
