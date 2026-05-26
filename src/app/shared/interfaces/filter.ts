export interface Filter {
    categories?: number[],
    owner?:boolean,
    subscription?: SubscriptionFilter,
}

export type SubscriptionFilter='not-subscribed'|'suscribed'|'all'