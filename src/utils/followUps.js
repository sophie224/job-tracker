import { daysBetween } from './dateTime.js'

export const FOLLOW_UP_DAYS = 10

export function findFollowUps(applications, upcomingInterviews, today = new Date()) {
  const planned = new Set(upcomingInterviews.map((interview) => interview.application.id))

  return applications
    .filter((app) => app.status === 'applied' && app.applied_at && !planned.has(app.id))
    .map((application) => {
      const { applied_at, followed_up_at } = application
      const again = Boolean(followed_up_at && followed_up_at > applied_at)
      return { application, again, days: daysBetween(again ? followed_up_at : applied_at, today) }
    })
    .filter(({ days }) => days >= FOLLOW_UP_DAYS)
    .sort((a, b) => b.days - a.days)
}
