import notifee, {
  TimestampTrigger,
  TriggerType,
  RepeatFrequency,
} from '@notifee/react-native';
import { Interview, Task } from '@types';
import { parseISO } from 'date-fns';

async function requestPermission(): Promise<boolean> {
  const settings = await notifee.requestPermission();
  return settings.authorizationStatus >= 1;
}

function toDate(date: string | Date): Date {
  if (typeof date === 'string') {
    return parseISO(date);
  }
  return date;
}

export async function scheduleNotification(
  title: string,
  body: string,
  date: Date | string,
  data?: Record<string, string>,
): Promise<string> {
  const granted = await requestPermission();
  if (!granted) {
    throw new Error('Notification permission not granted');
  }

  const triggerDate = toDate(date);
  const trigger: TimestampTrigger = {
    type: TriggerType.TIMESTAMP,
    timestamp: triggerDate.getTime(),
  };

  const id = await notifee.createTriggerNotification(
    {
      title,
      body,
      data: data ?? {},
    },
    trigger,
  );

  return id;
}

export async function cancelNotification(id: string): Promise<void> {
  await notifee.cancelNotification(id);
}

export async function cancelAllNotifications(): Promise<void> {
  await notifee.cancelAllNotifications();
}

export async function scheduleInterviewReminder(
  interview: Interview,
): Promise<string> {
  const interviewDate = toDate(interview.date);
  const reminderTime = new Date(interviewDate.getTime() - 60 * 60 * 1000);

  if (reminderTime.getTime() <= Date.now()) {
    throw new Error('Interview is in the past or too soon for a reminder');
  }

  const typeLabel = interview.type
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return scheduleNotification(
    'Interview Reminder',
    `You have a ${typeLabel} interview${interview.interviewer ? ` with ${interview.interviewer}` : ''} in 1 hour`,
    reminderTime,
    { interviewId: interview.id, applicationId: interview.application_id },
  );
}

export async function scheduleFollowUpReminder(
  followUp: { id: string; application_id: string; title: string; date: Date | string },
): Promise<string> {
  const followUpDate = toDate(followUp.date);

  if (followUpDate.getTime() <= Date.now()) {
    throw new Error('Follow-up date is in the past');
  }

  return scheduleNotification(
    'Follow-Up Reminder',
    followUp.title,
    followUpDate,
    { followUpId: followUp.id, applicationId: followUp.application_id },
  );
}

export async function scheduleTaskReminder(
  task: Task,
): Promise<string> {
  if (!task.due_date) {
    throw new Error('Task has no due date');
  }

  const dueDate = toDate(task.due_date);
  const reminderTime = new Date(dueDate.getTime() - 30 * 60 * 1000);

  if (reminderTime.getTime() <= Date.now()) {
    throw new Error('Task is due soon or in the past');
  }

  return scheduleNotification(
    'Task Reminder',
    `Task due in 30 minutes: ${task.title}`,
    reminderTime,
    { taskId: task.id, applicationId: task.application_id ?? '' },
  );
}
