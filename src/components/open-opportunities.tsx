import { useEffect } from 'react';
import { queryOptions, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { getPublicOpportunities } from '@/lib/volunteer.functions';
import { TrackCard } from './track-card';
export const opportunitiesOptions=()=>queryOptions({queryKey:['opportunities'],queryFn:()=>getPublicOpportunities(),staleTime:10000});
export function useOpenOpportunities(){
 const client=useQueryClient();
 useEffect(()=>{let timer:ReturnType<typeof setTimeout>|undefined;const refresh=()=>{if(timer)clearTimeout(timer);timer=setTimeout(()=>void client.invalidateQueries({queryKey:['opportunities']}),150);};const channel=supabase.channel(`opportunities-${crypto.randomUUID()}`).on('postgres_changes',{event:'INSERT',schema:'public',table:'opportunities'},refresh).on('postgres_changes',{event:'UPDATE',schema:'public',table:'opportunities'},refresh).subscribe(status=>{if(status==='SUBSCRIBED')void client.invalidateQueries({queryKey:['opportunities']});}); const focus=()=>refresh();window.addEventListener('focus',focus);return()=>{if(timer)clearTimeout(timer);void supabase.removeChannel(channel);window.removeEventListener('focus',focus);};},[client]);
 return useSuspenseQuery(opportunitiesOptions()).data;
}
export function CoordinatorOpportunity(){const rows=useOpenOpportunities();const row=rows.find(t=>t.title.startsWith('Volunteer Coordinator'));return row?<section className="panel mt-8"><p className="eyebrow mb-5">Volunteer operations • open appointment</p><TrackCard track={row}/></section>:null;}
