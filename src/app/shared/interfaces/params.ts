import { SubscriptionFilter } from "./filter";

export interface Params {
    page?: number,
    search?: string,
    categories?: number[],
    filter?: string,
    owner?: boolean,
    subscription?: SubscriptionFilter,
}
