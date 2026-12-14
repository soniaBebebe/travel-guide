export type ItemType = 'activity' | 'transport' | 'meal' | 'note';

export interface ItineraryItem {
    id: string;
    tripId: string;
    dayDate: Date;
    startTime: string | null;
    type: ItemType;
    title: string;
    notes: string|null;
    orderIndex: number;
}

export type ItineraryDraft=Omit<ItineraryItem, 'id'>;

export const itemTypeLabels: Record <ItemType, string>={
    activity: 'Активность',
    transport: 'Транспорт',
    meal: 'Еда',
    note: 'Заметка'
};
