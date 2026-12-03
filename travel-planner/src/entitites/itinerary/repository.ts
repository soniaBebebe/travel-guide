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