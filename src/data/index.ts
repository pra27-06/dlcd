import { StudyTopic, PyqQuestion } from '../types';
import { TOPICS_UNITS_1_2 } from './topicsUnits12';
import { TOPICS_UNITS_3_4 } from './topicsUnits34';
import { PYQS_UNITS_1_2 } from './pyqsUnits12';
import { PYQS_UNITS_3_4 } from './pyqsUnits34';

export { UNITS, SOURCE_PAPERS, ONE_DAY_SCHEDULE, REPEAT_HOTLIST } from './meta';

export const ALL_TOPICS: StudyTopic[] = [...TOPICS_UNITS_1_2, ...TOPICS_UNITS_3_4];
export const ALL_PYQS: PyqQuestion[] = [...PYQS_UNITS_1_2, ...PYQS_UNITS_3_4];

export function getTopicsByUnit(unit: 1 | 2 | 3 | 4): StudyTopic[] {
  return ALL_TOPICS.filter((t) => t.unit === unit).sort((a, b) => a.order - b.order);
}

export function getPyqsByTopic(topicId: string): PyqQuestion[] {
  return ALL_PYQS.filter((q) => q.topicId === topicId);
}
