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