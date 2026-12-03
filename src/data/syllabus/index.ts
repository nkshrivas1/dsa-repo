import { SUBJECTS, SUBJECTS_BY_ID } from './subjects';
import { UNITS } from './units';
import { UNIT1_TOPICS } from './unit1';
import { UNIT2_TOPICS } from './unit2';
import { UNIT3_TOPICS } from './unit3';
import { UNIT4_TOPICS } from './unit4';
import { UNIT5_TOPICS } from './unit5';
import { UNIT6_TOPICS } from './unit6';
import { OOPS_MODULE1_TOPICS } from './oops/module1';
import { OOPS_MODULE2_TOPICS } from './oops/module2';
import { OOPS_MODULE3_TOPICS } from './oops/module3';
import { OOPS_MODULE4_TOPICS } from './oops/module4';
import { OOPS_MODULE5_TOPICS, OOPS_MODULE6_TOPICS } from './oops/module5And6';
import { OOPS_MODULE7_TOPICS } from './oops/module7';
import { OOPS_MODULE8_TOPICS } from './oops/module8';
import { OOPS_MODULE9_TOPICS } from './oops/module9';
import { getTopicEnrichment } from './enrichments';
import { TOPIC_RESOURCES } from '../resources/dsaResources';
import { getOopTopicResource } from '../resources/oopsResources';
import { SubjectId, TopicDefinition, UnitDefinition, UnitId } from '../../types/syllabus';

export { SUBJECTS, SUBJECTS_BY_ID, UNITS };

const RAW_TOPICS: TopicDefinition[] = [
  ...UNIT1_TOPICS,
  ...UNIT2_TOPICS,
  ...UNIT3_TOPICS,
  ...UNIT4_TOPICS,
  ...UNIT5_TOPICS,
  ...UNIT6_TOPICS,
  ...OOPS_MODULE1_TOPICS,
  ...OOPS_MODULE2_TOPICS,
  ...OOPS_MODULE3_TOPICS,
  ...OOPS_MODULE4_TOPICS,
  ...OOPS_MODULE5_TOPICS,
  ...OOPS_MODULE6_TOPICS,
  ...OOPS_MODULE7_TOPICS,
  ...OOPS_MODULE8_TOPICS,
  ...OOPS_MODULE9_TOPICS,
];

const UNIT_MAP: Record<string, UnitDefinition> = Object.fromEntries(UNITS.map((u) => [u.id, u]));

export const ALL_TOPICS: TopicDefinition[] = RAW_TOPICS.map((topic) => {
  const unit = UNIT_MAP[topic.unitId];
  const resolvedSubject: SubjectId = topic.subjectId ?? unit?.subjectId ?? 'dsa';
  const res =
    TOPIC_RESOURCES[topic.id] ??
    (resolvedSubject === 'oops'
      ? getOopTopicResource(topic.id, topic.unitNumber, topic.title, topic.difficulty)
      : undefined);
  const enriched = getTopicEnrichment(topic);
  return {
    ...topic,
    subjectId: resolvedSubject,
    displayLabel:
      topic.displayLabel ??
      unit?.displayLabel ??
      (resolvedSubject === 'oops' ? `Module ${topic.unitNumber}` : `Unit ${topic.unitNumber}`),
    prerequisites: topic.prerequisites?.length ? topic.prerequisites : res?.prerequisites ?? [],
    relatedTopicIds: topic.relatedTopicIds?.length ? topic.relatedTopicIds : res?.relatedTopics ?? [],
    content: {
      ...topic.content,
      whereUsed: topic.content.whereUsed ?? enriched.whereUsed,
      detailedExplanation: topic.content.detailedExplanation ?? enriched.detailedExplanation,
      pseudocode: topic.content.pseudocode ?? enriched.pseudocode,
      edgeCases: topic.content.edgeCases ?? enriched.edgeCases,
      dryRun: topic.content.dryRun ?? enriched.dryRun,
      applications: topic.content.applications ?? enriched.applications,
      sortingMeta: topic.content.sortingMeta ?? enriched.sortingMeta,
    },
  };
});

export const TOPICS_BY_ID: Record<string, TopicDefinition> = Object.fromEntries(
  ALL_TOPICS.map((t) => [t.id, t])
);

export function getTopicPath(topicOrId: TopicDefinition | string): string {
  const topic = typeof topicOrId === 'string' ? TOPICS_BY_ID[topicOrId] : topicOrId;
  if (!topic) return '/learn/dsa/singly-linked-list-insertion';
  return `/learn/${topic.subjectId ?? 'dsa'}/${topic.id}`;
}

export function getUnitsForSubject(subjectId: SubjectId): UnitDefinition[] {
  return UNITS.filter((u) => u.subjectId === subjectId);
}

export function getTopicsForSubject(subjectId: SubjectId): TopicDefinition[] {
  return ALL_TOPICS.filter((t) => (t.subjectId ?? 'dsa') === subjectId);
}

export function getTopicsForUnit(unitId: UnitId): TopicDefinition[] {
  return ALL_TOPICS.filter((t) => t.unitId === unitId);
}

export function getAdjacentTopics(topicId: string): {
  prev: TopicDefinition | null;
  next: TopicDefinition | null;
} {
  const cur = TOPICS_BY_ID[topicId];
  if (!cur) return { prev: null, next: null };
  const subjectTopics = getTopicsForSubject(cur.subjectId ?? 'dsa');
  const idx = subjectTopics.findIndex((t) => t.id === topicId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? subjectTopics[idx - 1] : null,
    next: idx < subjectTopics.length - 1 ? subjectTopics[idx + 1] : null,
  };
}
