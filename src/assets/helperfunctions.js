import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
dayjs.extend(duration)

export function getTimeDifferenceDescription(fromTime, toTime) {
    const diffInMs = toTime.diff(fromTime)
    const isLater = diffInMs > 0
    const absDuration = dayjs.duration(Math.abs(diffInMs))

    const hours = absDuration.hours()
    const minutes = absDuration.minutes()

    let parts = []
    if (hours > 0) parts.push(`${hours} hour${hours !== 1 ? 's' : ''}`)
    if (minutes > 0) parts.push(`${minutes} minute${minutes !== 1 ? 's' : ''}`)

    const timeString = parts.join(' and ') || '0 minutes'
    const direction = isLater ? 'later' : 'earlier'

    return `${timeString} ${direction}`
}