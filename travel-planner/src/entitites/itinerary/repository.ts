import {supabase} from '@/shared/API/supabase';
import{format} from 'date-fns';
import type { ItineraryItem, ItineraryDraft, ItemType } from './model';

interface ItemRow{
    id:string;
    trip_id: string;
    day_date: string;
    start_time: string | null;
    type: ItemType;
    title: string;
    notes: string|null;
    order_index: number;
}

const toDomain = (r: ItemRow): 
ItineraryItem =>({
    id: r.id,
    tripId: r.trip_id,
    dayDate: new Date(r.day_date),
    startTime: r.start_time,
    type: r.type,
    title: r.title,
    notes: r.notes,
    orderIndex: r.order_index
});

const toRow = (i: Partial<ItineraryDraft>)=>{
    const row: Record<string, unknown> = {};
    if(i.tripId !==undefined) row.trip_id = i.tripId;
    if (i.dayDate !==undefined) row.day_date=format(i.dayDate, 'yyyy-MM-dd');
    if (i.startTime !==undefined) row.start_time=i.startTime;
    if (i.type !== undefined) row.type=i.type;
    if (i.title !== undefined) row.title = i.title;
    if (i.notes !==undefined) row.notes=i.notes;
    if(i.orderIndex !==undefined) row.order_index = i.orderIndex;
    return row;
}

export const itineraryRepository = {
    async findByTrip(tripId:string) : Promise<ItineraryItem[]>{
        const {data, error} = await supabase
        .from('itinerary_items')
        .select('*')
        .eq('trip_id', tripId)
        .order('day_date')
        .order('order_index');
        if (error) throw new Error(error.message);
        return (data ?? []).map(toDomain);
    },
    async create (draft:ItineraryDraft): Promise<ItineraryItem>{
        const{data,error}=await supabase
        .from('itinerary_items')
        .insert(toRow(draft))
        .select()
        .single();
        if (error) throw new Error(error.message);
        return toDomain(data);
    },
    async remove(id:string): Promise<void> {
        const {error} = await supabase
        .from('itinerary_items')
        .delete()
        .eq('id', id);
        if (error) throw new Error(error.message);
    },
}
