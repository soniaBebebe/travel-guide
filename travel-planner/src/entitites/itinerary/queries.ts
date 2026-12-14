import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type{ItineraryDraft} from './model';
import { itineraryRepository } from "./repository";

export const itineraryKeys={
    byTrip:( tripId: string) => ['trips', 'tripId', 'itinerary'] as const,
};

export const useItinerary = (tripId: string) =>
    useQuery({
        queryKey: itineraryKeys.byTrip(tripId),
        queryFn: ()=> itineraryRepository.findByTrip(tripId),
    });

export const useCreateItem=(tripId: string)=>{
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (draft: ItineraryDraft) => itineraryRepository.create(draft),
        onSuccess: () => qc.invalidateQueries({queryKey: itineraryKeys.byTrip(tripId)}),
    });
};

export const useDeleteItem=(tripId: string)=>{
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => itineraryRepository.remove(id),
        onSuccess: () => qc.invalidateQueries({queryKey: itineraryKeys.byTrip(tripId)}),
    });
};

