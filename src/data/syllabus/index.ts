import { UNITS } from './units';
import { UNIT1_TOPICS } from './unit1';
import { UNIT2_TOPICS } from './unit2';
import { UNIT3_TOPICS } from './unit3';
import { UNIT4_TOPICS } from './unit4';
import { UNIT5_TOPICS } from './unit5';
import { UNIT6_TOPICS } from './unit6';
import { getTopicEnrichment } from './enrichments';
import { TOPIC_RESOURCES } from '../resources/dsaResources';
import { TopicDefinition, UnitId } from '../../types/syllabus';

export { UNITS };

const RAW_TOPICS: TopicDefinition[] = [
  ...UNIT1_TOPICS,
  ...UNIT2_TOPICS,
  ...UNIT3_TOPICS,
  ...UNIT4_TOPICS,
  ...UNIT5_TOPICS,
  ...UNIT6_TOPICS,
];

export const ALL_TOPICS: TopicDefinition[] = RAW_TOPICS.map((topic) => {
  const res = TOPIC_RESOURCES[topic.id];
  const enriched = getTopicEnrichment(topic);
  return {
    ...topic,
    prerequisites: res?.prerequisites ?? topic.prerequisites ?? [],
    relatedTopicIds: res?.relatedTopics ?? topic.relatedTopicIds ?? [],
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

export function getTopicsForUnit(unitId: UnitId): TopicDefinition[] {
  return ALL_TOPICS.filter((t) => t.unitId === unitId);
}

export function getAdjacentTopics(topicId: string): {
  prev: TopicDefinition | null;
  next: TopicDefinition | null;
} {
  const idx = ALL_TOPICS.findIndex((t) => t.id === topicId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_TOPICS[idx - 1] : null,
    next: idx < ALL_TOPICS.length - 1 ? ALL_TOPICS[idx + 1] : null,
  };
}
