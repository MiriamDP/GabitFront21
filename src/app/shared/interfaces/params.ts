import { Filter } from "./filter";

export interface Params {
    page?: number,
    search?: string,
    categories?: number[],
    filter?: string,
}
