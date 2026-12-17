import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type StoryForm, toDraft } from "../domain/story";
import { storyRepository } from "../infrastructure/storyRepository";

// A story shows up in many lists (feed, trending, related, tag, profile,
// search, bookmarks), each with its own staleTime. After a write mark every
// cached query stale: only the mounted ones refetch, the rest refetch on use.
export function useSaveStory(id: number | undefined) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (f: StoryForm) => (id ? storyRepository.update(id, toDraft(f)) : storyRepository.create(toDraft(f))),
    onSuccess: () => void qc.invalidateQueries(),
  });
}

export function useDeleteStory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: storyRepository.remove,
    onSuccess: () => void qc.invalidateQueries(),
  });
}
