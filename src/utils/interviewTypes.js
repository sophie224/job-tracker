export const INTERVIEW_TYPES = [
  { value: 'phone_screen', label: 'Phone screen' },
  { value: 'technical', label: 'Technical' },
  { value: 'behavioral', label: 'Behavioral' },
  { value: 'onsite', label: 'Onsite' },
  { value: 'final', label: 'Final round' },
  { value: 'other', label: 'Other' },
]

export function interviewTypeLabel(type) {
  return INTERVIEW_TYPES.find((option) => option.value === type)?.label ?? type
}
