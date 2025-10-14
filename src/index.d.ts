import { HttpStatusCode } from "axios";
import { TranslationLabel } from "..";

export interface Detail {
    detail: string;
}

export type Callback<T> = (data: T, status: HttpStatusCode) => void;

export type Label = TranslationLabel;




export enum Languages {
    tr = "tr",
    "tr_TR" = "tr_TR",
    en = "en",
    "en_GB" = "en_GB",
    "*" = "*",
}
