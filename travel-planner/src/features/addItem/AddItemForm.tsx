import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';
import { useCreateItem, useItinerary } from '@/entitites/itinerary/queries';
import { itemTypeLabels, type ItemType } from '@/entitites/itinerary/model';
import type { Trip } from '@/entitites/trip/model';
import { days } from '@/shared/lib/dateRange';

export const AddItemForm = ({trip} : {trip:Trip}) => {
    const tripDays = days(trip.dates);
    const [dayIso, setDayIso] = useState(format(tripDays[0], 'yyyy-MM-dd'));
    const [title, setTitle] = useState('');
    const [startTime, setStartTime] = useState('');
    const [type, setType] = useState<ItemType>('activity');
    const [error, setError] = useState<string | null>(null);

    const {data:items} = useItinerary(trip.id);
    const createItem = useCreateItem(trip.id);

    const submit = () => {
        setError(null);
        const sameDay = (items ?? []).filter(
            (i) => format(i.dayDate, 'yyyy-MM-dd') === dayIso
        );

        createItem.mutate(
            {
                tripId: trip.id,
                dayDate: parseISO(dayIso),
                startTime: startTime || null,
                type,
                title: title.trim(),
                notes:null,
                orderIndex:sameDay.length * 1000,
            },
            {
                onSuccess: () =>{
                    setTitle('');
                    setStartTime('');
                },
                onError: (e) => setError(e.message),
            },
        );
    }
    return(
            <div className="card">
                <div className="field">
                    <label htmlFor="item-title">Что делаем</label>
                    <input id="item-title" value={title} onChange={(e)=> setTitle(e.target.value)} placeholder="Прогулка по старому городу"/>
                </div>
            </div>
        )
}
