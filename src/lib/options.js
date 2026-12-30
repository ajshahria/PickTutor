// Must match the lists in the server's src/schemas.js.
export const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'ICT', 'Programming', 'Accounting', 'Economics', 'Bangla', 'Art', 'Music'];
export const LEVELS = ['Primary', 'Secondary', 'Higher secondary', 'University', 'Adult'];
export const MODES = { online: 'Online', 'in-person': 'In person', both: 'Online or in person' };
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const TIMES = { morning: 'Morning (before 12)', afternoon: 'Afternoon (12–5)', evening: 'Evening (after 5)' };
export const SORTS = { top: 'Top rated', price_asc: 'Lowest price', price_desc: 'Highest price', reviews: 'Most reviews', newest: 'Newest' };

/** Lessons need 12 hours' notice, as in the server's src/services/slots.js. */
export const canStillBook = (time) => new Date(time) - new Date() >= 12 * 60 * 60 * 1000;

export const lessonPrice = (tutor, type) => (type === 'trial' ? tutor.trial.price : tutor.hourlyRate);
export const money = (amount) => (amount === 0 ? 'Free' : `$${amount}`);
export const plural = (count, word) => `${count.toLocaleString('en')} ${word}${count === 1 ? '' : 's'}`;
