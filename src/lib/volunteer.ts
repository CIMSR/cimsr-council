import { z } from 'zod';
import { legalName } from './content';
export const stages = ['Applied','Interview Scheduled','Meeting Completed (Awaiting Agreement)','Retainer Signed (Ready for Task)','Active & Executing','Unresponsive / Reassigned'] as const;
export const opportunitySchema = z.object({ id:z.uuid().optional(), title:z.string().trim().min(2).max(200).refine(v=>!(/\bdirector\b/i.test(v)), 'Director is reserved for the Board of Directors'), category:z.string().trim().min(2).max(100), badge:z.string().trim().min(2).max(100).refine(v=>!(/\bdirector\b/i.test(v)), 'Use an operational title, not Director'), description:z.string().trim().min(10).max(4000), icon:z.enum(['medical','science','board']), status:z.enum(['open','paused','archived']) });
export function taskAttention(task:{status:string;assigned_at:string;due_at:string;confirmed_at:string|null}, now=Date.now()) {
 if(task.status!=='assigned') return 'closed';
 if(new Date(task.due_at).getTime()<now || (!task.confirmed_at && now>new Date(task.assigned_at).getTime()+24*3600000)) return 'overdue';
 return task.confirmed_at?'confirmed':'unconfirmed';
}
export function canGrantAccess(executed:boolean,tasks:{status:string;assigned_at:string;due_at:string;confirmed_at:string|null}[],now=Date.now()) {
 return executed && tasks.some(t=>t.status==='assigned' && t.confirmed_at!==null && new Date(t.confirmed_at).getTime()<=new Date(t.assigned_at).getTime()+24*3600000 && new Date(t.due_at).getTime()>now);
}
export const messageTypes=['Post-Meeting Agreement Reminder','24-Hour Confirmation Gate','Anti-Silence Warning','Task Reassignment'] as const;
export function accountabilityMessage(type:string,name:string,task:string,deadline:string) {
 const intro=`Dear ${name || 'Volunteer'},\n\n`;
 const copy:Record<string,string>={
 'Post-Meeting Agreement Reminder':'Thank you for meeting with us. Please review both pages of the Volunteer Retainer & Covenant Agreement and submit your electronic acceptance in your applicant portal. Institutional sign-off is recorded separately.',
 '24-Hour Confirmation Gate':`Please confirm your assigned task “${task || 'your assigned task'}” in the applicant portal within 24 hours of assignment. Repository/system access requires an executed agreement and timely confirmation. Deadline: ${deadline || 'see your portal'} (Toronto time).`,
 'Anti-Silence Warning':`We have not received the required confirmation or progress update for “${task || 'your assigned task'}”. Please contact the Volunteer Coordinator immediately. Your task deadline is ${deadline || 'shown in your portal'} (Toronto time). Unconfirmed or overdue work may be reassigned.`,
 'Task Reassignment':`The task “${task || 'your assigned task'}” has been reassigned. Please stop work on that task and contact the Volunteer Coordinator before resuming any contribution. Access authorization will be reviewed.`
 };
 return intro+(copy[type]??copy['Post-Meeting Agreement Reminder'])+`\n\nVolunteer Coordinator\n${legalName}\ncimsrvolunteerteam@rescueteam.com`;
}
