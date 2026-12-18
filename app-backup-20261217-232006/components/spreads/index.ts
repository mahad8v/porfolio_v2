import resume from './resume';
import work from './work';
import study from './caseStudy';
import contact from './contact';
import { fieldnotes } from '@/data/fieldnotes';
import { daylight } from '@/data/daylight';

export const ids = ['resume', 'work', 'fieldnotes', 'daylight', 'contact'];
export const spreads = [resume, work, study(fieldnotes), study(daylight), contact];
