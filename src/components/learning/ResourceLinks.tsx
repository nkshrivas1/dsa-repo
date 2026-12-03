import React from 'react';
import { TOPIC_RESOURCES } from '../../data/resources/dsaResources';
import { GFGResourceCard } from './GFGResourceCard';
import { LeetCodeProblemList } from './LeetCodeProblemList';

export const ResourceLinks: React.FC<{ topicId: string }> = ({ topicId }) => {
  const entry = TOPIC_RESOURCES[topicId];
  if (!entry) return null;

  return (
    <div className="space-y-3">
      <GFGResourceCard links={entry.gfgLinks} />
      <LeetCodeProblemList
        problems={entry.leetcodeProblems}
        conceptualNote={entry.conceptualNote}
      />
    </div>
  );
};
